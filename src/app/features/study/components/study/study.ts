import {Component, HostListener, signal} from '@angular/core';
import {Subject, takeUntil} from 'rxjs';
import {Overlay} from '@angular/cdk/overlay';
import {MatDialog} from '@angular/material/dialog';

import {StudyFilter, StudyGrid} from '@study/components';
import {UserRoleEnum} from '@study/enums';
import {Result} from '@shared/enums';
import {SnackBarAdapterService} from '@shared/services';
import {AuthService} from '@core/services';

@Component({
  selector: 'app-study',
  imports: [
    StudyGrid,
    StudyFilter
  ],
  templateUrl: './study.html',
  styleUrl: './study.scss'
})
export class Study {
  filter = signal<any>(null);
  innerWidth!: number;

  refreshGrid = signal<boolean>(false);

  destroy$: Subject<boolean> = new Subject<boolean>();

  constructor(private dialog: MatDialog,
              public authService: AuthService,
              private snackBar: SnackBarAdapterService,
              private overlay: Overlay) {}

  @HostListener('window:resize')
  onResize() {
    this.innerWidth = window.innerWidth;
  }


  ngOnInit(): void {
    this.onResize();
  }

  setFilter(filter: any) {
    this.filter.set(filter);
  }

  changeStatusBtn(event: string[]) {
    // Assign actions were removed from UI; keep handler for output compatibility.
  }

  protected readonly UserRoleEnum = UserRoleEnum;
}
