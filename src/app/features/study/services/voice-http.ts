import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

import {RouteTags} from '@core/enums';
import {IUserVoiceDto} from '@study/models';

@Injectable()
export class VoiceHttp {
  preUrl = `${RouteTags.ReportingVoice}`;

  constructor(private http: HttpClient) {}

  uploadVoice(guid: string, file: any) {
    const formData = new FormData();
    formData.append('studyGuid', guid);
    formData.append('file', file, file.name);
    return this.http.post(`${this.preUrl}Upload`, formData);
  }

  getVoices(serviceName: string): Observable<any> {
    return this.http.get(`${serviceName}`);
  }

  // برای دانلود فایل
  downloadVoice(id: string): Observable<Blob> {
    return this.http.get(`${this.preUrl}download/${id}`, { responseType: 'blob' });
  }

  // برای استریم پخش
  streamVoice(id: string): Observable<Blob> {
    return this.http.get(`${this.preUrl}stream/${id}`, { responseType: 'blob' });
  }

  // برای حذف
  deleteVoice(id: string): Observable<void> {
    return this.http.delete<void>(`${this.preUrl}delete/${id}`);
  }
}
