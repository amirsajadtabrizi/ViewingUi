import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

import {RouteTags} from '@core/enums';
import {ICreateUser, IRoleUser} from '@users/models';

@Injectable()
export class UserHttp {
  preUrl = `${RouteTags.User}`;

  constructor(private httpClient: HttpClient) { }

  getPagedListUser(queryParams: string): Observable<any> {
    return this.httpClient.get(`${this.preUrl}GetPagedList${queryParams}`);
  }

  getRoleList(): Observable<IRoleUser[]> {
    return this.httpClient.get<IRoleUser[]>(`${RouteTags.Auth}Role/List`);
  }

  getReportingServer(): Observable<any> {
    return this.httpClient.get(`${RouteTags.ReportingServer}GetAll`)
  }

  createUser(user: ICreateUser) {
    return this.httpClient.post(`${this.preUrl}Create`, user);
  }

  updateUser(user: ICreateUser) {
    return this.httpClient.put(`${this.preUrl}${user.id}`, user);
  }

  deleteUser(id: number, isActive: boolean) {
    return this.httpClient.post(`${this.preUrl}Delete?id=${id}&isActive=${isActive}`, {});
  }

  findUser(id: number): Observable<any> {
    return this.httpClient.get(`${this.preUrl}find?id=${id}`);
  }

  findReportingServer(id: string): Observable<any> {
    return this.httpClient.get(`${RouteTags.ReportingServer}find?id=${id}`);
  }
}
