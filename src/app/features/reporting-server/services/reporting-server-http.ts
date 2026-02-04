import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

import {RouteTags} from '@core/enums';
import {IReportingServer} from '@reportingServer/models';

@Injectable()
export class ReportingServerHttp {
  preUrl = `${RouteTags.ReportingServer}`;

  constructor(private httpClient: HttpClient) { }

  getReportingServer(queryParams: string): Observable<any> {
    return this.httpClient.get(`${this.preUrl}GetPagedList${queryParams}`);
  }

  createReportingServer(reportingServer: IReportingServer) {
    return this.httpClient.post(`${this.preUrl}Add`, reportingServer);
  }

  updateReportingServer(reportingServer: IReportingServer, id: string) {
    return this.httpClient.put(`${this.preUrl}updateReportingServer/${id}`, reportingServer);
  }

  deleteReportingServer(id: string) {
    return this.httpClient.delete(`${this.preUrl}Delete/${id}`);
  }
}
