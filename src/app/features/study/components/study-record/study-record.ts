import {Component, Inject, Signal, signal} from '@angular/core';
import {finalize, Subject, takeUntil} from 'rxjs';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {MatDivider} from '@angular/material/divider';
import {MatSlider, MatSliderThumb} from '@angular/material/slider';
import {MatTooltipModule} from '@angular/material/tooltip';

import {DraggableDirective} from '@shared/directives';
import {EmptyPageComponent, SpinnerOverlayComponent} from '@shared/components';
import {DateTime} from '@shared/utilities';
import {FileUploader} from '@shared/models';
import {RouteTags} from '@core/enums';
import {Result} from '@shared/enums';

import {VoiceCapture} from '@study/components';
import {VoiceHttp} from '@study/services/voice-http';
import {IUserVoiceDto, IVoicePlayer} from '@study/models';


@Component({
  selector: 'app-study-record',
  imports: [
    DraggableDirective,
    SpinnerOverlayComponent,
    VoiceCapture,
    MatDivider,
    MatSlider,
    EmptyPageComponent,
    MatTooltipModule,
    MatSliderThumb
  ],
  providers: [VoiceHttp],
  templateUrl: './study-record.html',
  styleUrl: './study-record.scss'
})
export class StudyRecord {

  files: FileUploader[] = [];
  loading = signal<boolean>(false);
  errorRequest = signal<boolean>(false);
  uploaded = signal<any>(null);
  destroy$: Subject<boolean> = new Subject<boolean>();
  getService!: string;
  bodyUploadService: any;

  voices = signal<IVoicePlayer[]>([]);
  private rafId: number | null = null;

  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
              public dialogRef: MatDialogRef<StudyRecord>,
              private voiceHttp: VoiceHttp) {}

  ngOnInit() {
    this.getService = `${RouteTags.ReportingVoice}GetVoices/${this.data.guid}`;
    this.bodyUploadService = {imagingServiceId: this.data.id};
    this.loadVoices();
  }

  uploadFile(file: any) {
    this.loading.set(true);
    this.voiceHttp.uploadVoice(this.data.guid, file)
      .pipe(takeUntil(this.destroy$), finalize(() => this.loading.set(false)))
      .subscribe({
      next: (file: any) => {
        this.loadVoices();
        this.uploaded.set(file);
      },
      error: (err) => {
        console.log(err)
        this.uploaded.set(null);
      }
    })
  }

  closeDialog(type?: Result, value?: number) {
    const result = type === undefined ? Result.Cancel : type;
    this.dialogRef.close(result);
  }

  loadVoices() {
    this.loading.set(true);
    this.voiceHttp.getVoices(this.getService)
      .pipe(takeUntil(this.destroy$), finalize(() => this.loading.set(false)))
      .subscribe({
        next: (files: any) => {
          const players = files.data.map((dto: any) => this.createVoiceModel(dto));
          this.voices.set(players);
          this.errorRequest.set(false);
        },
        error: () => {
          this.errorRequest.set(true);
        }
      })
  }

  createVoiceModel(dto: IUserVoiceDto): IVoicePlayer {
    const audioUrl = signal<string | null>(null);
    const playing = signal(false);
    const duration = signal(0);
    const currentTime = signal(0);

    let playerRef: HTMLAudioElement | null = null;

    return {
      dto,
      audioUrl,
      playing,
      duration,
      currentTime,

      togglePlay: () => {
        if (!playerRef) {
          playerRef = document.querySelector(`#audio-${dto.id}`) as HTMLAudioElement;
          if (!playerRef) return;
        }

        if (playing()) {
          playerRef.pause();
          playing.set(false);
          this.stopRafLoop();
        } else {
          if (!audioUrl()) {
            // اولین بار: از سرور استریم بگیر
            this.voiceHttp.streamVoice(dto.id).subscribe(blob => {

              const url = URL.createObjectURL(new Blob([blob], { type: 'audio/mpeg' }));
              audioUrl.set(url);
              playerRef!.src = url;
              playerRef!.load();

              playerRef!.onloadedmetadata = () => {
                duration.set(playerRef!.duration);
                playerRef!.play()
                  .then(() => {
                    playing.set(true);
                    this.startRafLoop(playerRef, currentTime);
                  })
                  .catch(err => console.error('خطا در پخش:', err));
              };

              playerRef!.load(); // لود کن تا متادیتا بخونه
            });
          } else {
            // صدا قبلاً دانلود شده
            playerRef.play().then(() => {
              playing.set(true);
              this.startRafLoop(playerRef, currentTime);
            });
          }
        }
      },

      onLoadedMetadata: (player: HTMLAudioElement) => {
        if (!isNaN(player.duration) && player.duration !== Infinity) {
          duration.set(player.duration);
        } else {
          player.currentTime = Number.MAX_SAFE_INTEGER;
          player.ontimeupdate = () => {
            player.ontimeupdate = null;
            duration.set(player.duration);
            player.currentTime = 0;
          };
        }
      },

      onTimeUpdate: (player: HTMLAudioElement) => {
        currentTime.set(player.currentTime);
      },

      onEnded: () => {
        playing.set(false);
        currentTime.set(0);
        if (playerRef) {
          playerRef.currentTime = 0;
        }
        this.stopRafLoop();
      },

      previewSeek: (e: Event) => {
        const input = e.target as HTMLInputElement;
        const val = +input.value;
        currentTime.set(val);
      },

      commitSeek: (e: Event) => {
        /*const val = +(e.target as HTMLInputElement).value;
        if (playerRef) {
          playerRef.currentTime = val;
        }*/

        const input = e.target as HTMLInputElement;
        const val = +input.value;
        const audio = document.getElementById(`audio-${dto.id}`) as HTMLAudioElement;
        audio.currentTime = val;
        currentTime.set(val);
        if (playing()) {
          audio.play();
        }
      },

      download: () => {
        this.voiceHttp.downloadVoice(dto.id);
      },

      delete: () => {
        this.voiceHttp.deleteVoice(dto.id).subscribe(() => {
          this.voices.set(this.voices().filter(v => v.dto.id !== dto.id));
        });
      }
    };
  }

  format(sec: number): string {
    if (!sec || isNaN(sec)) return '00:00';
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  private startRafLoop(player: any, currentTime: any) {
    const update = () => {
      currentTime.set(player.currentTime);
      if (!player.paused) {
        this.rafId = requestAnimationFrame(update);
      }
    };
    this.rafId = requestAnimationFrame(update);
  }

  private stopRafLoop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

  protected readonly DateTime = DateTime;
}
