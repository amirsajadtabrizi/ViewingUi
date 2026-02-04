import {Component, EventEmitter, Input, Output, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatDialog} from "@angular/material/dialog";
import {Overlay} from "@angular/cdk/overlay";
import {humanizeBytes, NgxUploaderModule, UploaderOptions, UploadInput, UploadOutput} from "ngx-uploader";
import {BehaviorSubject, Observable, switchMap} from "rxjs";
import {AnalysisAttachmentChangedResult, FileUploader} from "@shared/models";

import {ActionButtonStyle, IActionButton} from "@shared/action-button/models/action-button";
import {CommonModule} from "@angular/common";
import {MatTooltipModule} from "@angular/material/tooltip";
import {MatExpansionModule} from "@angular/material/expansion";
import {ActionButtonComponent} from "@shared/action-button/components/action-button/action-button.component";
import {AttachmentService} from '@shared/services/attachment.service';

@Component({
  selector: 'app-file-uploader',
  templateUrl: './file-uploader.component.html',
  styleUrls: ['./file-uploader.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatTooltipModule,
    ReactiveFormsModule,
    NgxUploaderModule,
    MatExpansionModule,
    ActionButtonComponent
  ]
})
export class FileUploaderComponent {

  downloading = signal<boolean>(false);
  deleting = signal<boolean>(false);
  formData!: FormData;
  myFiles!: FileUploader[];
  private _disableReloadRequestButton$ = new BehaviorSubject<boolean>(false);
  disableReloadRequestButton$ = this._disableReloadRequestButton$.asObservable();
  reloadRequestAction: IActionButton[] = [
    {
      isGridButton: false,
      label: 'Try again',
      displayClass: 'w-100',
      cssClass: `${ActionButtonStyle.header.cssClass.Accept}`,
      icon: ActionButtonStyle.header.icon.Reload,
      key: 'ReloadRequest',
      onClick: () => this.emitReLoading.emit(true),
      isDisabled$: this.disableReloadRequestButton$
    }
  ];

  @Input() data: any;
  @Input() getAttachmentService!: string;
  @Input() uploadAttachmentService!: string;
  @Input() deleteAttachmentService!: string;
  @Input() downloadAttachmentService!: string;
  @Input() errorRequest!: boolean;
  @Input() attachmentChanged!: AnalysisAttachmentChangedResult[] ;
  @Input() attachmentRemove!: number[] ;
  @Input() disableActions = false;
  @Input() set disableReloadAction(val: boolean) {
    this._disableReloadRequestButton$.next(val)
  }
  @Input() set files(val) {
    this.myFiles = val;
    this.filesChange.emit(val);
  }
  get files(): any[] {
    return this.files || [];
  }

  uploadInput!: EventEmitter<UploadInput>;
  // tslint:disable-next-line: ban-types
  humanizeBytes!: Function;
  dragOver!: boolean;
  options!: UploaderOptions;
  footerActions!: IActionButton[];
  private _disableSubmitButton$ = new BehaviorSubject<boolean>(false);
  disableSubmitButton$: Observable<boolean> = this._disableSubmitButton$.asObservable();
  selectedFile!: FileUploader | null;
  max = 1;
  disableUpload = false;
  updateMode = false;

  descriptionControl = new FormControl('', Validators.maxLength(500));
  step = signal(1);

  @Output() filesChange = new EventEmitter();
  @Output() emitLoading = new EventEmitter();
  @Output() emitReLoading = new EventEmitter();

  constructor(private attachmentService: AttachmentService,
              public dialog: MatDialog,
              private overlay: Overlay) {}

  ngOnInit() {
    this.options = {
      concurrency: 1,
      maxUploads: 1,
      allowedContentTypes: [
        'image/png',
        'application/msexcel',
        'application/vnd.ms-excel',
        'application/vnd-xls',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        '.xls',
        '.xlsx',
        'text/csv',
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/plain'
      ]
    };
    //this.files = [];
    this.uploadInput = new EventEmitter<UploadInput>();
    this.humanizeBytes = humanizeBytes;
    this.setFooterActions();
  }

  setStep(index: number) {
    this.step.set(index);
  }

  setFooterActions() {
    this.footerActions = [
      {
        isGridButton: false,
        displayClass: 'w-100',
        label: 'Upload',
        cssClass: `${ActionButtonStyle.header.cssClass.Accept} w-100`,
        key: 'SubmitUploader',
        isDisabled$: this.disableSubmitButton$,
        onClick: () => this.submit(),
      }
    ]
  }

  submit() {
    if(!this.selectedFile || this.descriptionControl.errors) {
      return
    }
    if(this.data && this.selectedFile) {
      const addRequestBody = {
        ...this.data,
        ...{file: this.selectedFile.file}
      }
      const updateRequestBody = {
        attachmentId: this.selectedFile.fileDataId,
        description: this.descriptionControl.value ?? ''
      }
      if(this.updateMode) {
        this.sendRequest(this.attachmentService.updateDescriptionFile(updateRequestBody))
      } else {
        this.sendRequest(this.attachmentService.uploadFile(this.uploadAttachmentService, addRequestBody))
      }

    }
  }

  private sendRequest(req: any) {
    this.setLoading(true)
    req.pipe(
      switchMap(() => this.attachmentService.getAttachments(this.getAttachmentService))
    ).subscribe({
      next: (files: any) => {
        this.setLoading(false)
        this.myFiles = this.attachmentService.setFiles(files.data ? [files.data] : []);
        this.changeMode(false)
      },
      error: () => {
        this.setLoading(false)
      }
    })
  }

  private setLoading(val: boolean) {
    this.emitLoading.emit(val);
    this._disableSubmitButton$.next(val)
  }

  onUploadOutput(output: UploadOutput): void {
    switch (output.type) {
      case 'allAddedToQueue':
        break;
      case 'addedToQueue':
        if (typeof output.file !== 'undefined') {
          if(this.myFiles.length >= this.max) {
            return
          }
          const item = new FileUploader();
          item.file = output.file;
          this.selectedFile = item;
          if(this.myFiles.length >= this.max) {
            this.disableUpload = true
          } else {
            this.disableUpload = false
          }
        }
        break;
      case 'uploading':
        break;
      case 'removed':
        break;
      case 'cancelled':
        break;
      case 'dragOver':
        this.dragOver = true;
        break;
      case 'dragOut':
      case 'drop':
        this.dragOver = false;
        break;
      case 'rejected':
        this.onUploadOutput({type: 'addedToQueue', file: output.file})
        break;
      case 'done':
        break;
    }
  }

  changeMode(updateMode: boolean, file?: any) {
    this.updateMode = updateMode;
    this.myFiles.map((item) => {
      item.updating = false
      return item
    })
    this.selectedFile = file ?? null;
    if(file) {
      file.updating = true;
      this.descriptionControl.setValue(file.description);
      const cancelUpdateAction = this.footerActions.find((action) => action.key == 'CancelUpdateAttachment')
      if(!cancelUpdateAction) {
        this.footerActions.push({
          isGridButton: false,
          label: 'cancel',
          cssClass: `${ActionButtonStyle.header.cssClass.Cancel} w-147px`,
          key: 'CancelUpdateAttachment',
          onClick: () => this.changeMode(false),
        })
      }
    } else {
      this.descriptionControl.reset();
      this.footerActions = this.footerActions.filter((action) => action.key !== 'CancelUpdateAttachment')
    }

  }

  removeFile(file: any): void {
    this.deleting.set(true)
    file.deleting = true;
    if(file.file.id) {
      this.attachmentService.deleteFile(this.deleteAttachmentService, file.file.id).pipe(
        switchMap(() => this.attachmentService.getAttachments(this.getAttachmentService))
      ).subscribe({
        next: (files: any) => {
          this.deleting.set(false);
          this.myFiles = this.attachmentService.setFiles(files.data ? [files.data] : []);
          this.changeMode(false)
        },
        error: () => {
          this.deleting.set(false);
        }
      })
    }

  }

  downloadFile(fileDataId: any , fileName: any, event: any): void {
    event.stopPropagation();
    const isFileSaved = this.myFiles.find((item: any) => {
      return item.file.id == fileDataId;
    });
    if(this.downloading()) {
      return
    }
    if (isFileSaved !== undefined) {
      this.downloading.set(true);
      isFileSaved.downloading = true;
      // download file from server
      this.attachmentService.downloadFile(this.downloadAttachmentService, fileDataId).subscribe({
        next: (response) => {
          const dataType = response.type;
          const binaryData: any[] = [];
          binaryData.push(response);
          const downloadLink = document.createElement('a');

          downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, {type: dataType}));
          if (fileName != null) {
            downloadLink.setAttribute('download', fileName);
          }
          document.body.appendChild(downloadLink);
          downloadLink.click();
          downloadLink.remove();
          this.downloading.set(false);
          isFileSaved.downloading = false;
        },
        error: (err) => {
          this.downloading.set(false);
          isFileSaved.downloading = false;
        }
      });
    } else {
      // download file locally
      const result: any = this.myFiles.find((item: FileUploader) => {
        if (item.file !== undefined) {
          item.file.id == fileDataId;
          return item;
        } else {
          return undefined;
        }
      });
      const downloadLink = document.createElement('a');
      if(result && result.hasOwnProperty('file') && result.file !== undefined) {
        downloadLink.href = window.URL.createObjectURL(result.file.nativeFile);
        if (fileName != null) {
          downloadLink.setAttribute('download', fileName);
        }
        document.body.appendChild(downloadLink);
        downloadLink.click();
        downloadLink.remove();
      }

    }
  }

}
