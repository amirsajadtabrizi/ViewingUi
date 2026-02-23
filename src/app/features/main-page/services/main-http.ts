import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';

import {RouteTags} from '@core/enums';
import {IChangePassword} from '@mainPage/models/change-password';

@Injectable({
  providedIn: 'root'
})
export class MainHttp {
  preUrl = `${RouteTags.Auth}`;

  constructor(private httpClient: HttpClient) { }

  changePassword(password: IChangePassword) {
    return this.httpClient.post(`${this.preUrl}changePassword`, password)
  }

  getUserStudies() {
    return this.httpClient.post(`${RouteTags.Study}GetUserStudies`, {});
  }

  getStudyByStudyInstanceUid(studyInstanceUid: string | number) {
    return this.httpClient.post<any>(`${RouteTags.Study}GetStudyByStudyInstanceUid`, {studyInstanceUid});
  }

}
