import {Component, HostListener, signal} from '@angular/core';
import {BehaviorSubject, Observable, Subject, takeUntil} from 'rxjs';
import {Overlay} from '@angular/cdk/overlay';
import {MatDialog} from '@angular/material/dialog';

import {StudyAssignUser, StudyFilter, StudyGrid} from '@study/components';
import {ActionButtonComponent} from '@shared/action-button/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {RoleEnum, UserRoleEnum} from '@study/enums';
import {Result} from '@shared/enums';
import {SnackBarAdapterService} from '@shared/services';
import {AuthService} from '@core/services';

@Component({
  selector: 'app-study',
  imports: [
    StudyGrid,
    ActionButtonComponent,
    StudyFilter
  ],
  templateUrl: './study.html',
  styleUrl: './study.scss'
})
export class Study {
  filter = signal<any>(null);
  headerAction!: IActionButton[];
  innerWidth!: number;

  private _disableAssignButton$ = new BehaviorSubject<boolean>(true);
  disableAssignButton$: Observable<boolean> = this._disableAssignButton$.asObservable();
  private _tooltipAssignButton$ = new BehaviorSubject<string>('select studies');
  tooltipAssignButton$: Observable<string> = this._tooltipAssignButton$.asObservable();
  selectedStudiesGuId!: string[];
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
    this.setHeaderActions();
    this.onResize();
  }

  private setHeaderActions() {
    this.headerAction = [
      {
        isGridButton: false,
        icon: ActionButtonStyle.grid.icon.UserDoctor,
        label: 'Assign Radiologist',
        cssClass: ActionButtonStyle.header.cssClass.AssignFill,
        key: 'AssignRadiologist',
        isDisabled$: this.disableAssignButton$,
        tooltip$: this.tooltipAssignButton$,
        onClick: () => this.assignStudiesToUser(RoleEnum.Radiologist),
      },
      {
        isGridButton: false,
        icon: ActionButtonStyle.grid.icon.UserEdit,
        label: 'Assign Typist',
        cssClass: `${ActionButtonStyle.header.cssClass.PurpleAdd} w-156px`,
        key: 'AssignTypist',
        isDisabled$: this.disableAssignButton$,
        tooltip$: this.tooltipAssignButton$,
        onClick: () => this.assignStudiesToUser(RoleEnum.Typist),
      },
    ]
  }

  private assignStudiesToUser(roleId: number) {
    const dialogRef = this.dialog.open(StudyAssignUser, {
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      width: this.innerWidth >= 600 ? '500px' : '100%',
      maxWidth: this.innerWidth >= 600 ? '500px' : '100%',
      autoFocus: false,
      disableClose: true,
      panelClass: this.innerWidth >= 600 ? '' : 'full-page-dialog',
      position: {
        top: this.innerWidth >= 600 ? '' : '52px',
        right: this.innerWidth >= 600 ? '' : '0'
      },
      data: {roleId: roleId, studyGuids: this.selectedStudiesGuId}
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if (result === Result.Ok) {
        this.snackBar.open('Set ImagingService to Study successfully.', 'success');
        this.refreshGrid.set(!this.refreshGrid());
      }
      if (result === Result.Error) {
        this.snackBar.open('Set ImagingService to Study encountered an error.', 'error');
      }
    });

    // close after 20 mins
    dialogRef.afterOpened().pipe(takeUntil(this.destroy$)).subscribe(_ => {
      setTimeout(() => {
        dialogRef.close();
      }, 1800000);
    });

  }

  setFilter(filter: any) {
    this.filter.set(filter);
  }

  changeStatusBtn(event: string[]) {
    this.selectedStudiesGuId = event;
    if(event && event.length > 0) {
      this._disableAssignButton$.next(false);
      this._tooltipAssignButton$.next('');
    } else {
      this._disableAssignButton$.next(true);
      this._tooltipAssignButton$.next('select studies');
    }
  }

  protected readonly UserRoleEnum = UserRoleEnum;
}
