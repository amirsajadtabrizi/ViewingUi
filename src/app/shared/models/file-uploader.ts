import {FileUploadResultType} from "@shared/enums";
import {UploadFile} from 'ngx-uploader';

export class FileUploader {
  description: string | undefined;
  file: UploadFile | undefined;
  fileDataId: string | number | undefined;
  status?: 'U' | 'A' | 'R' | 'O';
  downloading?: boolean;
  updating?: boolean;
  deleting?: boolean;
}

export interface IFileUploadResponseDataFormat {
  fileDataId: string | number;
  description: string;
}

export interface IFileUploadResult {
  data: IFileUploadResponseDataFormat;
  resultType: FileUploadResultType;
}

export interface AnalysisAttachmentChangedResult {
  descriptionChanged: boolean;
  fileDataIdChanged: boolean;
  fileNameChanged: boolean;
}

export class FileInfo {
  //description: string | undefined;
  //fileDataId: string | number | undefined;
  fileName: string | undefined;
  //status?: 'U' | 'A' | 'R' | 'O';
  id: string | undefined;
}
