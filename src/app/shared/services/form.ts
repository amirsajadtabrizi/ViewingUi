import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FormService {

  constructor(private httpClient: HttpClient) { }

  getPagedList(serviceName: string, queryParams: string): Observable<any> {
    return this.httpClient.get(`${serviceName}${queryParams}`);
  }
}
