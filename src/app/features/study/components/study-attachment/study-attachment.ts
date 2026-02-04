import {Component, Inject, signal} from '@angular/core';
import {finalize, Subject, takeUntil} from 'rxjs';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

import {DraggableDirective} from "@shared/directives";
import {FileUploaderComponent} from "@shared/components/file-uploader/file-uploader.component";
import {SpinnerOverlayComponent} from "@shared/components";
import {FileUploader} from '@shared/models';
import {RouteTags} from '@core/enums';
import {AttachmentService} from '@shared/services/attachment.service';
import {Result} from '@shared/enums';

@Component({
  selector: 'app-study-attachment',
  imports: [
    DraggableDirective,
    FileUploaderComponent,
    SpinnerOverlayComponent
  ],
  providers: [AttachmentService],
  templateUrl: './study-attachment.html',
  styleUrl: './study-attachment.scss'
})
export class StudyAttachment {
  files: FileUploader[] = [];
  loading = signal<boolean>(false);
  errorRequest = signal<boolean>(false);
  destroy$: Subject<boolean> = new Subject<boolean>();
  getService!: string;
  uploadService = `${RouteTags.ReportingAttachment}upload`;
  deleteService = `${RouteTags.ReportingAttachment}`;
  downloadService = `${RouteTags.ReportingAttachment}downloadAttachment`;
  bodyUploadService: any;

  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
              public dialogRef: MatDialogRef<StudyAttachment>,
              private attachmentService: AttachmentService) {}

  ngOnInit() {
    this.getService = `${RouteTags.ReportingAttachment}GetAttachmentInfo?studyGuid=${this.data.guid}`;
    this.bodyUploadService = {imagingServiceId: this.data.id};
    this.getData()
  }

  getData() {
    this.loading.set(true);
    this.attachmentService.getAttachments(this.getService)
      .pipe(takeUntil(this.destroy$), finalize(() => this.loading.set(false)))
      .subscribe({
        next: (files: any) => {
          this.files = this.attachmentService.setFiles(files.data ? [files.data] : []);
          this.errorRequest.set(false);
        },
        error: () => {
          this.errorRequest.set(true);
        }
      })
  }

  closeDialog(type?: Result, value?: number) {
    const result = type === undefined ? Result.Cancel : type;
    this.dialogRef.close(result);
  }

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }
}
