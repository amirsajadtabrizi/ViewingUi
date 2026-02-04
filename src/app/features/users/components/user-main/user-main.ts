import {Component, HostListener, inject, Renderer2, signal} from '@angular/core';
import {Subject, takeUntil} from 'rxjs';
import {Overlay} from '@angular/cdk/overlay';
import {MatDialog} from '@angular/material/dialog';

import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {ActionButtonComponent} from '@shared/action-button/components';
import {ShareDataService, SnackBarAdapterService} from '@shared/services';
import {Result} from '@shared/enums';

import {UserFilter, UserGrid, UserModal} from '@users/components';
import {IUserFilter} from '@users/models';

@Component({
  selector: 'app-user-main',
  imports: [
    UserFilter,
    ActionButtonComponent,
    UserGrid
  ],
  templateUrl: './user-main.html',
  styleUrl: './user-main.scss'
})
export class UserMain {
  headerAction!: IActionButton[];
  destroy$: Subject<void> = new Subject<void>();
  filter!: IUserFilter;
  readonly dialog = inject(MatDialog);
  innerWidth!: number;
  refreshGrid = signal<boolean>(false)

  constructor(private overlay: Overlay,
              private snackBar: SnackBarAdapterService) {}

  ngOnInit() {
    this.onResize();
    this.setHeaderActions();
  }

  @HostListener('window:resize')
  onResize() {
    this.innerWidth = window.innerWidth;
  }

  setFilter(filter: IUserFilter) {
    this.filter = filter;
  }

  private setHeaderActions() {
    this.headerAction = [
      {
        isGridButton: false,
        icon: ActionButtonStyle.header.icon.AddUser,
        label: 'Add User',
        cssClass: ActionButtonStyle.header.cssClass.AddCircle,
        key: 'AddUser',
        onClick: () => this.addUser(),
      },
    ]
  }

  private addUser() {
    const dialogRef = this.dialog.open(UserModal, {
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      width: this.innerWidth >= 600 ? '500px' : '100%',
      maxWidth: this.innerWidth >= 600 ? '500px' : '100%',
      height: this.innerWidth >= 600 ? 'calc(100% - 200px)' : 'calc(100% - 52px)',
      maxHeight: this.innerWidth >= 600 ? '890px' : '100%',
      autoFocus: false,
      disableClose: true,
      panelClass: this.innerWidth >= 600 ? '' : 'full-page-dialog',
      position: {
        top: this.innerWidth >= 600 ? '' : '52px',
        right: this.innerWidth >= 600 ? '' : '0'
      },
      data: {user: null}
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if (result === Result.Ok) {
        this.snackBar.open('User created successfully.', 'success');
        this.refreshGrid.set(!this.refreshGrid());
      }
      if (result === Result.Error) {
        this.snackBar.open('User creation encountered an error.', 'error');
      }
    });

    // close after 20 mins
    dialogRef.afterOpened().pipe(takeUntil(this.destroy$)).subscribe(_ => {
      setTimeout(() => {
        dialogRef.close();
      }, 1800000);
    });

  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
