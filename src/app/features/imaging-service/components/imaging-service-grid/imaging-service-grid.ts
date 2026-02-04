import {Component, HostListener, Input, signal} from '@angular/core';
import {BehaviorSubject, finalize, Subject, takeUntil} from 'rxjs';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import {Overlay} from '@angular/cdk/overlay';
import {GridReadyEvent, IServerSideDatasource, IServerSideGetRowsParams} from 'ag-grid-enterprise';
import {ColDef} from 'ag-grid-community';
import {AgGridAngular} from 'ag-grid-angular';

import {SnackBarAdapterService, UtilityService} from '@shared/services';
import {ActionButtonComponent} from '@shared/action-button/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {ConfirmModalComponent, ErrorPageComponent, SpinnerOverlayComponent} from '@shared/components';
import {Result} from '@shared/enums';
import {AbstractServerSide} from '@shared/ag-grid/abstract-server-side';
import {RowModelType} from '@shared/ag-grid/enums';

import {ImagingService} from '@imagingService/services';
import {ICreateImagingService, IImagingServiceGrid} from '@imagingService/models';
import {ImagingServiceAttachment, ImagingServiceModal} from '@imagingService/components';

@Component({
  selector: 'app-imaging-service-grid',
  imports: [
    AgGridAngular,
    ErrorPageComponent,
    SpinnerOverlayComponent
  ],
  providers: [ImagingService],
  templateUrl: './imaging-service-grid.html',
  styleUrl: './imaging-service-grid.scss'
})
export class ImagingServiceGrid extends AbstractServerSide {
  @Input('refreshGrid') set isRefreshGrid(refreshGridValue: boolean) {
    if(this.gridApi) {
      this.gridApi.refreshServerSide();
      this.gridApi.retryServerSideLoads();
    }
  }
  loading = signal<boolean>(false);
  private _totalCount$ = new BehaviorSubject<any>(null);
  totalCount$ = this._totalCount$.asObservable();
  destroy$: Subject<boolean> = new Subject<boolean>();
  isRetrying = true;
  innerWidth!: number;
  selectedRowId = signal<any>(null);

  get totalCount() {
    return this._totalCount$.getValue();
  }


  constructor(private imagingService: ImagingService,
              private dialog: MatDialog,
              private snackBar: SnackBarAdapterService,
              private overlay: Overlay) {
    super();
  }

  @HostListener('window:resize')
  onResize() {
    this.innerWidth = window.innerWidth;
  }

  ngOnInit() {
    this.onResize();
    this.totalCount$.pipe(takeUntil(this.destroy$)).subscribe({
      next: data => {
        if(typeof data == 'number' && data == 0) {
          if(this.gridApi) this.gridApi.showNoRowsOverlay()
        }
        if(typeof data == 'number' && data !== 0) {
          if(this.gridApi) this.gridApi.hideOverlay()
        }
      },
      error: error => {}
    })
  }

  onGridReady(params: GridReadyEvent<any>): void {
    this.gridApi = params.api;
    this.createColumnDefs();
    this.loading.set(true);
    const dataSource: IServerSideDatasource = {
      getRows: (params: IServerSideGetRowsParams) => {
        this.setRequestOptionalFilter(params.request);
        this.createQueryParams(this.requestModel)
        this.imagingService.getPagedListImagingService(this.queryParams).pipe(
          takeUntil(this.destroy$),
          finalize(() => this.loading.set(false))
        ).subscribe({
          next: (data: any) => {
            const rowsThisPage = data.data.items;
            // if on or after the last page, work out the last row.
            let lastRow = -1;
            if (params.request.endRow && data.data.totalCount <= params.request.endRow) {
              lastRow = data.data.totalCount;
            }
            // call the success callback
            this.isRetrying = true;
            params.success({
              rowData: rowsThisPage,
              rowCount: lastRow,
            })
          },
          error: (err: any) => {
            this.isRetrying = false;
            params.fail();
            this._totalCount$.next(0)
          }
        })
      },
    };
    this.gridApi.setGridOption("serverSideDatasource", dataSource);
  }

  createColumnDefs(): void {
    this.columnDefs = [
      {field: 'name', pinned: 'left', width: 120, headerName: 'Name', valueGetter: p => UtilityService.emptyString(p.data.name)},
      {field: 'imagingServiceCategory', headerName: 'Service Category', valueGetter: p => UtilityService.emptyString(p.data.imagingServiceCategory)},
      {field: 'serviceCode', headerName: 'Service Code', valueGetter: p => UtilityService.emptyString(p.data.serviceCode)},
      {field: 'nationalCode', headerName: 'National Code', valueGetter: p => UtilityService.emptyString(p.data.nationalCode)},
      {field: 'relativeValue', headerName: 'Relative Value', valueGetter: p => UtilityService.emptyString(p.data.relativeValue)},
      {field: 'privateTariff', headerName: 'Private Tariff', valueGetter: p => UtilityService.emptyString(p.data.privateTariff)},
      {field: 'semiPrivateTariff', headerName: 'Semi Private Tariff', valueGetter: p => UtilityService.emptyString(p.data.semiPrivateTariff)},
      {field: 'governmentTariff', headerName: 'Government Tariff', valueGetter: p => UtilityService.emptyString(p.data.governmentTariff)},
      {field: 'technical', headerName: 'Technical', valueGetter: p => UtilityService.emptyString(p.data.technical)},
      {field: 'professional', headerName: 'Professional', valueGetter: p => UtilityService.emptyString(p.data.professional)},
      {
        field: 'actions', headerName: 'Actions', pinned: 'right', resizable: false, cellRenderer: ActionButtonComponent,
        cellRendererParams: (params: any) => {
          let actions: IActionButton[] = [];
          actions = [
            {
              isGridButton: true,
              icon: ActionButtonStyle.grid.icon.UploadDocument,
              tooltip: 'upload document',
              cssClass: ActionButtonStyle.grid.cssClass.Modify,
              key: 'UploadDocument',
              onClick: () => this.attachTemplateToService(params.data)
            },
            {
              isGridButton: true,
              icon: ActionButtonStyle.grid.icon.Edit,
              tooltip: 'edit',
              cssClass: ActionButtonStyle.grid.cssClass.Edit,
              key: 'EditImagingService',
              onClick: (e: any) => this.onEditImagingService(params.data)
            },
            {
              isGridButton: true,
              icon: ActionButtonStyle.grid.icon.Delete,
              tooltip: 'delete',
              cssClass: ActionButtonStyle.grid.cssClass.Delete,
              key: 'DeleteImagingService',
              onClick: () => this.onDeleteImagingService(params.data)
            }
          ];
          return { actions };
        },
        width: 120,
      },
    ]
  }

  retryFetchData() {
    this.gridApi.retryServerSideLoads();
  }

  setDefaultColumnDef(): ColDef {
    return {...this.gridOptions.defaultColDef, ...
        {
          sortable: false,
          menuTabs: [],
          flex: 1,
          minWidth: 100
        }
    } as ColDef;
  }

  private onDeleteImagingService(item: IImagingServiceGrid) {
    /*if (item.role == UserRole.SuperAdmin && !this.isSuperAdmin()) {
      return
    }*/
    this.selectedRowId.set(item.id)
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      width: this.innerWidth >= 600 ? '400px' : '100%',
      maxWidth: this.innerWidth >= 600 ? '400px' : '100%',
      autoFocus: false,
      disableClose: true,
      position: {
        top: this.innerWidth >= 600 ? '100px' : '52px',
      },
      panelClass: this.innerWidth >= 600 ? '' : 'full-page-dialog',
      data: {
        headerTitle: 'Delete ImagingService',
        context: `Are you sure you want to delete ${item.name}?`,
        icon: '#trash-fill',
        fillIcon: 'var(--red)',
        btnCancel: { name: 'No'},
        btnSubmit: { name: 'Yes'},
        onEvent: (data: any) => {

          switch (data.action) {
            case 'confirm':
              this.deleteImagingService(item, dialogRef);
              break;
            default:
              break;
          }
        }
      },
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      this.selectedRowId.set(null);
      this.gridApi.redrawRows();
    });

    // close after 20 mins
    dialogRef.afterOpened().subscribe(_ => {
      setTimeout(() => {
        dialogRef.close();
      }, 1800000);
    });
  }

  private onEditImagingService(item: IImagingServiceGrid) {
    this.selectedRowId.set(item.id)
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
      data: {imagingService: item}
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      this.selectedRowId.set(null);
      this.gridApi.redrawRows();
      if (result === Result.Ok) {
        this.snackBar.open('imagingService created successfully.', 'success');
        this.gridApi.refreshServerSide();
      }
      if (result === Result.Error) {
        this.snackBar.open('imagingService creation encountered an error.', 'error');
      }
    });

    // close after 20 mins
    dialogRef.afterOpened().pipe(takeUntil(this.destroy$)).subscribe(_ => {
      setTimeout(() => {
        dialogRef.close();
      }, 1800000);
    });
  }

  private deleteImagingService(item: IImagingServiceGrid, dialog: MatDialogRef<ConfirmModalComponent>) {
    this.imagingService.deleteImagingService(item.id).subscribe({
      next: data => {
        dialog.close();
        this.snackBar.open(`ImagingService ${item.name} was deleted.`, 'info')
        this.gridApi.refreshServerSide();
      },
      error: err => {
        dialog.close();
        //this.snackBar.open(err.error, 'error')
      }
    })
  }

  private attachTemplateToService(item: any) {
    this.selectedRowId.set(item.id)
    const dialogRef = this.dialog.open(ImagingServiceAttachment, {
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      width: this.innerWidth >= 600 ? '400px' : '100%',
      maxWidth: this.innerWidth >= 600 ? '400px' : '100%',
      autoFocus: false,
      disableClose: true,
      position: {
        top: this.innerWidth >= 600 ? '100px' : '52px',
      },
      panelClass: this.innerWidth >= 600 ? '' : 'full-page-dialog',
      data: item
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      this.selectedRowId.set(null);
      this.gridApi.redrawRows();
      if (result === Result.Ok) {
        this.snackBar.open('template uploaded successfully.', 'success');
        this.gridApi.refreshServerSide();
      }
      if (result === Result.Error) {
        this.snackBar.open('upload template encountered an error.', 'error');
      }
    });

    // close after 20 mins
    dialogRef.afterOpened().pipe(takeUntil(this.destroy$)).subscribe(_ => {
      setTimeout(() => {
        dialogRef.close();
      }, 1800000);
    });

  }

  getRowClass(params: any) {
    if (params && params.data && params.data.id == this.selectedRowId()) {
      return 'bg-hover';
    }
    return '';
  }

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

  protected readonly RowModelType = RowModelType;
}
