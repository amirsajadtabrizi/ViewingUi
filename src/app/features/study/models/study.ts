import {signal} from '@angular/core';

export interface IStudyGid {
  guid: string,
  patientId: number;
  patientsName: string;
  studyDate: number;
  typistUser: string;
  firstTypistUser: string;
  doctorUser: string;
  isTyped: boolean;
  isDownloaded: boolean;
  series: any;
  serverDescription: string;
  isEdited: boolean;
  serviceName: string;
  description: string;
  patientDescription: string;
  havePatientDescriptionFile: boolean;
  patientsAge: string;
  isMissed: boolean;
  isTempMissedStudy: boolean;
  studyTime: number;
  isEmergencyStudy: boolean;
  isTempEmergencyStudy: boolean;
  isDescriptionListed: boolean;
  isTempDescriptionStudy: boolean;
  studyInstanceUid: string | number,
  studyDescription?: string;
  attachmentStatus: number;
  tracingCode: string;
  phoneNumber?: string;
  mobileNumber?: string;
}

export interface IStudyFilter {
  serverPartionGUID: string;
  patientId: string;
  patientsName: string;
  studyStartDate: string | Date;
  studyEndDate: string | Date;
  modality: string[];
  status: number;
  typistUserId: number;
  radiologistUserId: number;
  limitationDate: string | Date;
  imagingServiceId: number;
}

export interface ISetImagingServiceToStudy {
  studyGuid: string;
  imagingServiceId: number;
}

export interface IAssignUserToStudy {
  userId: number;
  studyGuids: string[];
}

export interface ISendTracingCodeSms {
  studyGuid: string;
  phoneNumber: string;
}

export interface IUserVoice {
  id: string;
  name: string;
  url: string;      // برای play
  blob?: Blob;      // برای دانلود (اختیاری)
  isPlaying?: boolean;
}

export interface IUserVoiceDto {
  id: string;
  fileName: string;
  fileType: string;
  entryDate: string;
}

export interface IVoicePlayer {
  dto: IUserVoiceDto;
  audioUrl: ReturnType<typeof signal<string | null>>;
  playing: ReturnType<typeof signal<boolean>>;
  duration: ReturnType<typeof signal<number>>;
  currentTime: ReturnType<typeof signal<number>>;
  togglePlay: () => void;
  onLoadedMetadata: (player: HTMLAudioElement) => void;
  onTimeUpdate: (player: HTMLAudioElement) => void;
  onEnded: () => void;
  previewSeek: (e: Event) => void;
  commitSeek: (e: Event) => void;
  download: () => void;
  delete: () => void;
}
