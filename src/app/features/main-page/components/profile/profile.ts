import {Component, signal} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {Overlay} from '@angular/cdk/overlay';
import {finalize} from 'rxjs';

import {AuthService} from '@core/services';
import {IUserInfo} from '@authentication/models';
import {MainHttp} from '@mainPage/services';
import {IStudyGid} from '@study/models';
import {ChangePassword} from '@mainPage/components';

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

  constructor(private authService: AuthService,
              private mainHttp: MainHttp,
              private dialog: MatDialog,
              private overlay: Overlay) {}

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
}
