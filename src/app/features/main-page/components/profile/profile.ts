import {Component, signal} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {Overlay} from '@angular/cdk/overlay';
import {finalize, map, of, switchMap} from 'rxjs';

import {AuthService} from '@core/services';
import {IUserInfo} from '@authentication/models';
import {MainHttp} from '@mainPage/services';
import {IStudyGid} from '@study/models';
import {ChangePassword} from '@mainPage/components';
import {SnackBarAdapterService} from '@shared/services';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile {
  userInfo = signal<IUserInfo | null>(null);
  userRole = signal<string | null>(null);
  studies = signal<IStudyGid[]>([]);
  loadingStudies = signal<boolean>(false);
  openingStudyGuid = signal<string | null>(null);

  constructor(private authService: AuthService,
              private mainHttp: MainHttp,
              private dialog: MatDialog,
              private overlay: Overlay,
              private snackBar: SnackBarAdapterService) {}

  ngOnInit() {
    this.userRole.set(this.authService.getUserRole());
    this.getUserInfo();
    this.getUserStudies();
  }

  private getUserInfo() {
    this.authService.getUserInfo().subscribe({
      next: data => {
        this.userInfo.set(data);
      },
      error: () => {
        this.userInfo.set(null);
      }
    });
  }

  private getUserStudies() {
    this.loadingStudies.set(true);
    this.mainHttp.getUserStudies().pipe(
      finalize(() => this.loadingStudies.set(false))
    ).subscribe({
      next: (response: any) => {
        const items = response?.data?.items ?? response?.data ?? response ?? [];
        this.studies.set(Array.isArray(items) ? items : []);
      },
      error: () => {
        this.studies.set([]);
      }
    });
  }

  openChangePassword() {
    const dialogRef = this.dialog.open(ChangePassword, {
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      width: '355px',
      autoFocus: false,
      disableClose: false
    });

    dialogRef.afterOpened().subscribe(() => {
      setTimeout(() => dialogRef.close(), 1800000);
    });
  }

  openStudyImage(study: IStudyGid) {
    if (!study?.studyInstanceUid) {
      return;
    }

    this.openingStudyGuid.set(study.guid);
    this.mainHttp.getStudyByStudyInstanceUid(study.studyInstanceUid).pipe(
      map(response => this.extractStudyImageUrl(response)),
      switchMap(url => {
        if (this.isValidHttpUrl(url)) {
          return of(url);
        }

        if (study?.tracingCode) {
          return this.authService.viewImageByTracingCode(study.tracingCode).pipe(
            map(response => this.extractStudyImageUrl(response))
          );
        }

        return of(null);
      }),
      finalize(() => this.openingStudyGuid.set(null))
    ).subscribe({
      next: url => {
        if (this.isValidHttpUrl(url)) {
          window.open(url, '_blank');
          return;
        }

        this.snackBar.open('لینک مشاهده تصویر معتبر نیست', 'error');
      },
      error: () => {
        this.snackBar.open('دریافت لینک تصویر با خطا مواجه شد', 'error');
      }
    });
  }

  formatStudyDate(study: IStudyGid): string {
    const date = study?.studyDate ? String(study.studyDate) : '';
    const time = study?.studyTime ? String(study.studyTime) : '';
    const value = `${date} ${time}`.trim();
    return value || '-';
  }

  private extractStudyImageUrl(response: any): string | null {
    if (typeof response === 'string') {
      return response;
    }

    if (typeof response?.data === 'string') {
      return response.data;
    }

    const candidates = [
      response?.viewerUrl,
      response?.data?.viewerUrl,
      response?.url,
      response?.data?.url,
      response?.link,
      response?.data?.link,
      response?.result,
      response?.data?.result,
      response?.value,
      response?.data?.value
    ];

    const url = candidates.find(item => typeof item === 'string' && item.trim().length > 0);
    return url ?? null;
  }

  private isValidHttpUrl(url: string | null): url is string {
    if (!url || typeof url !== 'string') {
      return false;
    }

    return /^https?:\/\//i.test(url.trim());
  }
}
