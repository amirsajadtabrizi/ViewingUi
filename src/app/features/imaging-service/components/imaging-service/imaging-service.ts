import {Component, HostListener, inject, signal} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {Subject, takeUntil} from 'rxjs';
import {Overlay} from '@angular/cdk/overlay';

import {ImagingServiceGrid, ImagingServiceModal} from '@imagingService/components';

import {ActionButtonComponent} from '@shared/action-button/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {Result} from '@shared/enums';
import {SnackBarAdapterService} from '@shared/services';

@Component({
  selector: 'app-imaging-service',
  imports: [
    ActionButtonComponent,
    ImagingServiceGrid
  ],
  templateUrl: './imaging-service.html',
  styleUrl: './imaging-service.scss'
})
export class ImagingService {
  innerWidth!: number;
  headerAction!: IActionButton[];
  destroy$: Subject<void> = new Subject<void>();
  readonly dialog = inject(MatDialog);
  refreshGrid = signal<boolean>(false);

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
        label: 'Add Imaging Service',
        cssClass: ActionButtonStyle.header.cssClass.AddCircle,
        key: 'AddImagingService',
        onClick: () => this.addImagingService(),
      },
    ]
  }

  private addImagingService() {
    const dialogRef = this.dialog.open(ImagingServiceModal, {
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
      data: {imagingService: null}
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if (result === Result.Ok) {
        this.snackBar.open('Imaging Service created successfully.', 'success');
        this.refreshGrid.set(!this.refreshGrid());
      }
      if (result === Result.Error) {
        this.snackBar.open('Imaging Service creation encountered an error.', 'error');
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
