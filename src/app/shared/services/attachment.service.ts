import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import {Observable} from "rxjs";
import {UploadFile} from "ngx-uploader";
import {FileUploader} from "@shared/models";
import {FileInfo} from "@shared/models/file-uploader";
import {RouteTags} from '@core/enums';

@Injectable()
export class AttachmentService {
  preUrl = `${RouteTags.ReportingAttachment}`;

  constructor(private httpClient: HttpClient) {}

  getAttachments(serviceName: string) {
    return this.httpClient.get(`${serviceName}`);
  }

  downloadFile(serviceName: string, id: number): Observable<any> {
    return this.httpClient.get(`${serviceName}?id=${id}`, { responseType: 'blob' as 'json' });
  }

  uploadFile(serviceName: string, body: any) {
    const formData = this.createFormDataFile(body, 'file');
    return this.httpClient.post(`${serviceName}`, formData);


  }

  createFormDataFile(
    input: any,
    filePropertyName: string
  ): FormData {
    const fd = new FormData();
    if (input.file.nativeFile) {
      fd.append('file', input.file.nativeFile, input.file.name);
    }
    for (const key in input) {
      if (input.hasOwnProperty(key) && key !== filePropertyName) {
        fd.append(key, input[key]);
      }
    }
    return fd;
  }

  updateDescriptionFile(body: any) {
    return this.httpClient.post(`${this.preUrl}attachment/UpdateAttachment`, body);
  }

  deleteFile(serviceName: string, id: string | number) {
    return this.httpClient.delete(`${serviceName}${id}`);
  }

  createFiles(attachments: FileUploader[]): {files: UploadFile[]; fileDescriptions: FileInfo[]} {
    const files: UploadFile[] = [];
    const fileDescriptions: FileInfo[] = [];

    attachments.forEach((item: FileUploader) => {
      if(item.file) {
        fileDescriptions.push({
          //description: item.description,
          //fileName: item.file.name,
          //fileDataId: item.fileDataId
        } as FileInfo);
        files.push(item.file);
      }
    });
    return {
      files,
      fileDescriptions
    };
  }

  createFile(attachment: FileUploader): {file: UploadFile | null; fileDescription: FileInfo | null} {
    let file: UploadFile | null = null;
    let fileDescription: FileInfo | null = null;
    if(attachment.file) {
      fileDescription = {
        //description: attachment.description,
        //fileName: attachment.file.name,
        //fileDataId: attachment.fileDataId
      } as FileInfo;
      file = attachment.file;
    }
    return {
      file,
      fileDescription
    };
  }

  setFiles(fileInfos: FileInfo[]): FileUploader[] {
    let index = 0;
    const files: FileUploader[] = [];
    fileInfos.forEach((fileInfo: FileInfo) => {
      files.push({
        //description: fileInfo.description,
        //fileDataId: fileInfo.fileDataId,
        //status: fileInfo.status,
        file: {
          id: fileInfo.id,
          name: fileInfo.fileName,
          fileIndex: index
        } as UploadFile
      } as FileUploader);
      index++;
    });
    return files;
  }
}
