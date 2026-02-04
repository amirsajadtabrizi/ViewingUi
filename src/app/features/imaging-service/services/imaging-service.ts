import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

import {RouteTags} from '@core/enums';
import {ICreateImagingService} from '@imagingService/models';

@Injectable()
export class ImagingService {
  preUrl = `${RouteTags.ImagingService}`;

  constructor(private httpClient: HttpClient) { }

  getPagedListImagingService(queryParams: string): Observable<any> {
    return this.httpClient.get(`${this.preUrl}GetPagedList${queryParams}`);
  }

  createImagingService(service: ICreateImagingService) {
    return this.httpClient.post(`${this.preUrl}Create`,service);
  }

  updateImagingService(service: ICreateImagingService) {
    return this.httpClient.put(`${this.preUrl}${service.id}`,service);
  }

  deleteImagingService(id: number) {
    return this.httpClient.delete(`${this.preUrl}${id}`);
  }

  getServiceCategory(): Observable<any> {
    return this.httpClient.get(`${RouteTags.ImagingServiceCategory}list`)
  }
}
