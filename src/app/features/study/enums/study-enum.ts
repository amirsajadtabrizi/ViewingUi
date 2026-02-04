export enum RoleEnum {
  All = 0,
  Admin = 1,
  User = 2,
  Editor = 3,
  ServerAdmin = 4,
  SuperAdmin = 5,
  Radiologist = 6,
  Typist = 7,
  BlockServerAdmin = 8,
}

export enum UserRoleEnum {
  Admin = 'Admin',
  User = 'User',
  Editor = 'Editor',
  ServerAdmin = 'ServerAdmin',
  SuperAdmin = 'SuperAdmin',
  Radiologist = 'Radiologist',
  Typist = 'Typist',
  BlockServerAdmin = 'BlockServerAdmin',
}

export enum AttachmentStatusEnum {
  All = 0,
  WaitingForVoice = 1,   // در انتظار ویس
  VoiceCompleted = 2,    // ویس انجام شده
  WaitingForTyping = 3,  // در انتظار تایپ
  Typed = 4,             // تایپ شده
  Downloaded = 5 ,        // دانلود شده
  UnDefined = 255
}

export enum ModalityEnum {
  Doc = 1,
  CR = 2,
  CT = 3,
  DX = 4,
  ES = 5,
  KO = 6,
  MG = 7,
  MR = 8,
  NM = 9,
  OT = 10,
  PR = 11,
  PT = 12,
  RF = 13,
  SC = 14,
  US = 15,
  XA = 16,
}
