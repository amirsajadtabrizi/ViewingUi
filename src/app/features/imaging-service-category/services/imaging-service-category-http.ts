import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

import {RouteTags} from '@core/enums';
import {ICreateImagingServiceCategory} from '@imagingServiceCategory/models';

@Injectable()
export class ImagingServiceCategoryHttp {
  preUrl = `${RouteTags.ImagingServiceCategory}`;

  constructor(private httpClient: HttpClient) { }

  getPagedListImagingServiceCategory(): Observable<any> {
    return this.httpClient.get(`${this.preUrl}list`);
  }

  createImagingServiceCategory(serviceCategory: ICreateImagingServiceCategory) {
    return this.httpClient.post(`${this.preUrl}Add`, serviceCategory);
  }

  deleteImagingServiceCategory(id: number) {
    return this.httpClient.delete(`${this.preUrl}Delete/${id}`);
  }
}
