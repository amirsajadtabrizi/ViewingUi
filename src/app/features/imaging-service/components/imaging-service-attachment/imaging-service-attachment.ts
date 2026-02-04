import {Component, Inject, signal} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

import {FileUploader} from '@shared/models';
import {AttachmentService} from '@shared/services/attachment.service';
import {Result} from '@shared/enums';
import {SpinnerOverlayComponent} from '@shared/components';
import {FileUploaderComponent} from '@shared/components/file-uploader/file-uploader.component';
import {finalize, Subject, takeUntil} from 'rxjs';
import {DraggableDirective} from '@shared/directives';
import {RouteTags} from '@core/enums';

@Component({
  selector: 'app-imaging-service-attachment',
  imports: [
    SpinnerOverlayComponent,
    FileUploaderComponent,
    DraggableDirective
  ],
  providers: [AttachmentService],
  templateUrl: './imaging-service-attachment.html',
  styleUrl: './imaging-service-attachment.scss'
})
export class ImagingServiceAttachment {

  files: FileUploader[] = [];
  loading = signal<boolean>(false);
  errorRequest = signal<boolean>(false);
  destroy$: Subject<boolean> = new Subject<boolean>();
  getService!: string;
  uploadService = `${RouteTags.AttachmentTemplate}upload`;
  deleteService = `${RouteTags.AttachmentTemplate}`;
  downloadService = `${RouteTags.AttachmentTemplate}download`;
  bodyUploadService: any;

  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
              public dialogRef: MatDialogRef<ImagingServiceAttachment>,
              private attachmentService: AttachmentService) {}

  ngOnInit() {
    this.getService = `${RouteTags.AttachmentTemplate}GetByImagingServiceIdAndRadiologistId?imagingServiceId=${this.data.id}`;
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
