import {Component, HostListener, inject, signal} from '@angular/core';
import {Subject, takeUntil} from 'rxjs';
import {MatDialog} from '@angular/material/dialog';
import {Overlay} from '@angular/cdk/overlay';

import {ActionButtonComponent} from '@shared/action-button/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {SnackBarAdapterService} from '@shared/services';
import {Result} from '@shared/enums';

import {ReportingServerGrid, ReportingServerModal} from '@reportingServer/components';

@Component({
  selector: 'app-reporting-server',
  imports: [
    ActionButtonComponent,
    ReportingServerGrid,
  ],
  templateUrl: './reporting-server.html',
  styleUrl: './reporting-server.scss'
})
export class ReportingServer {

  innerWidth!: number;
  headerAction!: IActionButton[];
  destroy$: Subject<void> = new Subject<void>();
  readonly dialog = inject(MatDialog);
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

  private setHeaderActions() {
    this.headerAction = [
      {
        isGridButton: false,
        icon: ActionButtonStyle.header.icon.AddCircle,
        label: 'Add Reporting Server',
        cssClass: ActionButtonStyle.header.cssClass.AddCircle,
        key: 'AddReportingServer',
        onClick: () => this.addReportingServer(),
      },
    ]
  }

  private addReportingServer() {
    const dialogRef = this.dialog.open(ReportingServerModal, {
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
      data: {server: null}
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if (result === Result.Ok) {
        this.snackBar.open('Reporting Server created successfully.', 'success');
        this.refreshGrid.set(!this.refreshGrid());
      }
      if (result === Result.Error) {
        this.snackBar.open('Reporting Server creation encountered an error.', 'error');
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
