export interface ILoginRequest {
  mobileNumber: string;
  password: string;
}

export interface IRequestOtpRequest {
  mobile: string;
}

export interface IVerifyOtpRequest {
  mobile: string;
  code: string;
}

export interface IRequestResetPasswordOtpRequest {
  mobile: string;
}

export interface IVerifyResetPasswordOtpRequest {
  mobile: string;
  code: string;
}

export interface IResetPasswordRequest {
  resetToken: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ILoginResponse {
  access_token: string;
  refresh_token: string;
}

export interface IUserInfo {
  username: string;
}

export interface IStudyByTracingCodeResponse {
  guid: string;
  mobileNumber: string;
  name: string;
  patientsAge: string;
  patientsName: string;
  studyDate: string;
  studyDescription: string;
  studyInstanceUid: string;
  studyTime: string;
  viewerUrl: string;
}
