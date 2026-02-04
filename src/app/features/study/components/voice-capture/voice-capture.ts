import {Component, ElementRef, EventEmitter, inject, Input, Output, signal, ViewChild} from '@angular/core';
import {MatSlider, MatSliderThumb} from '@angular/material/slider';
import {FormsModule} from '@angular/forms';

import {AudioRecorder} from '@study/services';
import {ActionButtonComponent} from '@shared/action-button/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';


@Component({
  selector: 'app-voice-capture',
  imports: [
    MatSlider,
    MatSliderThumb,
    FormsModule,
    ActionButtonComponent
  ],
  providers: [AudioRecorder],
  templateUrl: './voice-capture.html',
  styleUrl: './voice-capture.scss'
})
export class VoiceCapture {
  private rec = inject(AudioRecorder);

  @Input('uploaded') set uploaded(value: any) {
    if(value) {
      this.clear()
    }
  }

  @ViewChild('player', { static: false }) playerRef!: ElementRef<HTMLAudioElement>;
  @ViewChild('canvas', { static: false }) canvasRef!: ElementRef<HTMLCanvasElement>;

  audioUrl = signal<string | null>(null);
  state = signal<'idle' | 'recording' | 'paused'>('idle');
  playing = signal(false);
  duration = signal(0);
  currentTime = signal(0);
  recordedFile = signal<{ blob: Blob; url: string; mimeType: string } | null>(null);
  footerActions!: IActionButton[];

  private rafId: number | null = null;

  // 🎨 ویژوالایزر
  private audioCtx?: AudioContext;
  private analyser?: AnalyserNode;
  private source?: MediaStreamAudioSourceNode;
  private animationId?: number;
  private lastDataArray: Uint8Array | null = null;

  @Output() voiceFileEmit = new EventEmitter();

  constructor() {
    // بلافاصله loop رسم فعال بشه
    requestAnimationFrame(() => this.drawVisualizer());
  }

  ngOnInit() {
    this.setFooterActions();
  }

  private setFooterActions() {
    this.footerActions = [
      {
        isGridButton: false,
        displayClass: 'w-50',
        label: 'Upload',
        icon: ActionButtonStyle.grid.icon.Export,
        cssClass: `${ActionButtonStyle.header.cssClass.Add} w-100`,
        key: 'UploadVoice',
        onClick: () => this.upload(),
      },
      {
        isGridButton: false,
        displayClass: 'w-50',
        label: 'Delete',
        icon: ActionButtonStyle.grid.icon.Delete,
        cssClass: `${ActionButtonStyle.header.cssClass.Cancel} w-100`,
        key: 'DeleteVoice',
        onClick: () => this.clear()
      }
    ];
  }

  private upload(): void {
    const fileData = this.recordedFile();
    if (!fileData) return;

    const { blob, mimeType } = fileData;
    const file = new File([blob], `recording.${this.getExt(mimeType)}`, { type: mimeType });

    this.voiceFileEmit.emit(file);
  }

  private getExt(mimeType: string): string {
    if (mimeType.includes('webm')) return 'webm';
    if (mimeType.includes('ogg')) return 'ogg';
    if (mimeType.includes('mp4')) return 'm4a';
    return 'dat';
  }

  // ضبط
  async start() {
    if (this.isRecording() || this.isPaused()) {
      this.stop();
    }

    const stream = await this.rec.start();
    this.audioUrl.set(null);
    this.state.set('recording');

    this.audioCtx = new AudioContext();
    this.analyser = this.audioCtx.createAnalyser();
    this.source = this.audioCtx.createMediaStreamSource(stream);
    this.source.connect(this.analyser);
    this.analyser.fftSize = 256;
  }

  pause() {
    this.rec.pause();
    this.state.set('paused');
  }

  resume() {
    this.rec.resume();
    this.state.set('recording');
  }

  stop() {
    const result = this.rec.stop();
    this.recordedFile.set(result);
    this.audioUrl.set(result.url);
    this.state.set('idle');

    if (this.audioCtx) {
      this.audioCtx.close();
      this.audioCtx = undefined;
    }
    this.analyser = undefined;
    this.source = undefined;
  }

  onLoadedMetadata() {
    const audio = this.playerRef?.nativeElement;
    if (audio) {
      if (audio.duration === Infinity) {
        audio.currentTime = Number.MAX_SAFE_INTEGER;
        audio.ontimeupdate = () => {
          audio.ontimeupdate = null;
          this.duration.set(audio.duration);
          audio.currentTime = 0;
        };
      } else {
        this.duration.set(audio.duration);
      }
    }
  }

  // پخش
  togglePlay() {
    const audio = this.playerRef?.nativeElement;
    if (!audio) return;

    if (this.playing()) {
      audio.pause();
      this.playing.set(false);
      this.cancelRaf();
    } else {
      audio.play();
      this.playing.set(true);
      this.startRafLoop();
    }
  }

  private startRafLoop() {
    const audio = this.playerRef?.nativeElement;
    if (!audio) return;

    const update = () => {
      this.currentTime.set(audio.currentTime);
      if (this.playing()) {
        this.rafId = requestAnimationFrame(update);
      }
    };
    this.rafId = requestAnimationFrame(update);
  }

  private cancelRaf() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  onEnded() {
    this.playing.set(false);
    this.cancelRaf();
    this.currentTime.set(0);
  }

  clear() {
    if (this.audioUrl()) URL.revokeObjectURL(this.audioUrl()!);
    this.audioUrl.set(null);
    this.playing.set(false);
    this.currentTime.set(0);
    this.duration.set(0);
  }

  // state helpers
  isRecording = () => this.state() === 'recording';
  isPaused = () => this.state() === 'paused';

  format(sec: number): string {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  // 🎨 رسم ویژوالایزر
  private drawVisualizer() {
    if (!this.canvasRef) return;

    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d')!;
    const dpr = window.devicePixelRatio || 1;

    // تنظیم اندازه بر اساس DPR
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0); // reset
    ctx.scale(dpr, dpr);

    const midY = canvas.clientHeight / 2;
    const bufferLength = this.analyser ? this.analyser.frequencyBinCount : 64;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      this.animationId = requestAnimationFrame(draw);

      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

      // baseline
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(canvas.clientWidth, midY);
      ctx.strokeStyle = '#143366';
      ctx.lineWidth = 0.5;
      ctx.stroke();

      if (this.isRecording() && this.analyser) {
        this.analyser.getByteFrequencyData(dataArray);
        this.lastDataArray = dataArray.slice();
        this.drawBars(ctx, dataArray, canvas.clientWidth, canvas.clientHeight, midY);
      } else if (this.isPaused() && this.lastDataArray) {
        this.drawBars(ctx, this.lastDataArray, canvas.clientWidth, canvas.clientHeight, midY);
      }
      // حالت idle فقط baseline نمایش داده میشه
    };

    draw();
  }

  private drawBars(
    ctx: CanvasRenderingContext2D,
    dataArray: Uint8Array,
    width: number,
    height: number,
    midY: number
  ) {
    const bufferLength = dataArray.length;
    const step = 2;
    const barWidth = width / (bufferLength / step);
    let x = 0;

    for (let i = 0; i < bufferLength; i += step) {
      const v = dataArray[i];
      const prev = this.lastDataArray ? this.lastDataArray[i] : v;
      const smoothed = prev + (v - prev) * 0.2;
      const barHeight = (smoothed / 255) * (height / 2);

      ctx.beginPath();
      ctx.moveTo(x, midY - barHeight);
      ctx.lineTo(x, midY + barHeight);

      const intensity = smoothed / 255;
      ctx.strokeStyle = `rgb(${50 + intensity * 200}, 70, 150)`;
      ctx.lineWidth = 2;
      ctx.stroke();

      x += barWidth;
    }
  }

  // پیش‌نمایش
  previewSeek(event: Event) {
    const input = event.target as HTMLInputElement;
    const val = +input.value;
    this.currentTime.set(val);
  }

  // اعمال نهایی
  commitSeek(event: Event) {
    const input = event.target as HTMLInputElement;
    const val = +input.value;
    const audio = this.playerRef.nativeElement;
    audio.currentTime = val;
    this.currentTime.set(val);
    if (this.playing()) {
      audio.play();
    }
  }

  ngOnDestroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    this.cancelRaf();
    if (this.audioUrl()) {
      URL.revokeObjectURL(this.audioUrl()!);
    }
  }
}

