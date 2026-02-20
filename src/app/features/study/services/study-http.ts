import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';

import {RouteTags} from '@core/enums';
import {IAssignUserToStudy, ISendTracingCodeSms, ISetImagingServiceToStudy} from '@study/models';
import {Observable} from 'rxjs';

@Injectable()
export class StudyHttp {
  preUrl = `${RouteTags.Study}`;

  constructor(private httpClient: HttpClient) { }

  getPagedListStudy(queryParams: string) {
    return this.httpClient.get(`${this.preUrl}GetPagedList${queryParams}`);
  }

  setImagingServiceToStudy(req: ISetImagingServiceToStudy) {
    return this.httpClient.post(`${RouteTags.ReportingStudy}SetImagingServiceToStudy`, req);
  }

  assignTypistToStudy(req: IAssignUserToStudy) {
    return this.httpClient.post(`${RouteTags.ReportingStudy}AsignTypistToStudy`, req);
  }

  assignRadiologistToStudy(req: IAssignUserToStudy) {
    return this.httpClient.post(`${RouteTags.ReportingStudy}AsignRadilogistToStudy`, req);
  }

  downloadTemplate(guid: string): Observable<any> {
    return this.httpClient.get(`${RouteTags.ReportingAttachment}DownloadTemplate?studyGuid=${guid}`, { responseType: 'blob' as 'json' });
  }

  generateTracingCode(studyGuid: string) {
    return this.httpClient.post(`${this.preUrl}GenerateTracingCode`, {studyGuid: studyGuid});
  }

  sendTracingCodeSms(req: ISendTracingCodeSms) {
    return this.httpClient.post(`${this.preUrl}SendTracingCodeSms`, req);
  }

  setMobileNumberToStudy(req: ISendTracingCodeSms) {
    return this.httpClient.post(`${this.preUrl}SetMobileNumberToStudy`, req);
  }
}
