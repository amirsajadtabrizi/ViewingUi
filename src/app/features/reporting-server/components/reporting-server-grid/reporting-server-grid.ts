import {Component, HostListener, Input, signal} from '@angular/core';
import {AgGridAngular} from "ag-grid-angular";
import {Overlay} from '@angular/cdk/overlay';
import {GridReadyEvent, IServerSideDatasource, IServerSideGetRowsParams} from 'ag-grid-enterprise';
import {ColDef} from 'ag-grid-community';
import {BehaviorSubject, finalize, Subject, takeUntil} from 'rxjs';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';

import {ConfirmModalComponent, ErrorPageComponent, SpinnerOverlayComponent} from "@shared/components";
import {SnackBarAdapterService, UtilityService} from '@shared/services';
import {ActionButtonComponent} from '@shared/action-button/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {ReportingServerHttp} from '@reportingServer/services';
import {Result} from '@shared/enums';
import {RowModelType} from '@shared/ag-grid/enums';
import {EnumTools} from '@shared/utilities';
import {AbstractServerSide} from '@shared/ag-grid/abstract-server-side';

import {ReportingServerModal} from '@reportingServer/components';
import {IReportingServerDto, TariffBasisEnum} from '@reportingServer/models';

@Component({
  selector: 'app-reporting-server-grid',
  imports: [
    AgGridAngular,
    ErrorPageComponent,
    SpinnerOverlayComponent
  ],
  providers: [ReportingServerHttp],
  templateUrl: './reporting-server-grid.html',
  styleUrl: './reporting-server-grid.scss'
})
export class ReportingServerGrid extends AbstractServerSide {
  @Input('refreshGrid') set isRefreshGrid(refreshGridValue: boolean) {
    if(this.gridApi) {
      this.gridApi.refreshServerSide();
      this.gridApi.retryServerSideLoads();
    }
  }
  loading = signal<boolean>(false);
  errorRequest = signal<boolean>(false);
  destroy$: Subject<boolean> = new Subject<boolean>();
  innerWidth!: number;
  selectedRowId = signal<any>(null);
  private _totalCount$ = new BehaviorSubject<any>(null);
  totalCount$ = this._totalCount$.asObservable();
  isRetrying = true;


  constructor(private reportingServerHttp: ReportingServerHttp,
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
        this.reportingServerHttp.getReportingServer(this.queryParams).pipe(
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
      {field: 'name', headerName: 'Name', valueGetter: p => UtilityService.emptyString(p.data.name)},
      {field: 'tariffBasis', headerName: 'TariffBasis', valueGetter: p => EnumTools.getEnumItemValue(p.data.tariffBasis, TariffBasisEnum, '', false )},
      {field: 'startDate', headerName: 'StartDate', valueGetter: p => UtilityService.dateTimeFormatter(p.data.startDate)},
      {field: 'lastModifiedDate', headerName: 'LastModifiedDate', valueGetter: p => UtilityService.dateTimeFormatter(p.data.lastModifiedDate)},
      {
        field: 'actions', headerName: 'Actions', resizable: false, cellRenderer: ActionButtonComponent, maxWidth: 100,
        cellRendererParams: (params: any) => {
          let actions: IActionButton[] = [];
          actions = [
            {
              isGridButton: true,
              icon: ActionButtonStyle.grid.icon.Edit,
              tooltip: 'edit',
              cssClass: ActionButtonStyle.grid.cssClass.Edit,
              key: 'EditReportingServer',
              onClick: (e: any) => this.onEditReportingServer(params.data)
            },
            {
              isGridButton: true,
              icon: ActionButtonStyle.grid.icon.Delete,
              tooltip: 'delete',
              cssClass: ActionButtonStyle.grid.cssClass.Delete,
              key: 'DeleteReportingServer',
              onClick: () => this.onDeleteReportingServer(params.data)
            }
          ];
          return { actions };
        }
      },
    ]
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

  private onEditReportingServer(item: IReportingServerDto) {
    this.selectedRowId.set(item.serverPartionGuid)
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
      data: {server: item}
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      this.selectedRowId.set(null);
      this.gridApi.redrawRows();
      if (result === Result.Ok) {
        this.snackBar.open('Reporting Server created successfully.', 'success');
        this.gridApi.refreshServerSide();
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

  private onDeleteReportingServer(item: IReportingServerDto) {
    this.selectedRowId.set(item.serverPartionGuid)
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
              this.deleteReportingServer(item, dialogRef);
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
    })

    // close after 20 mins
    dialogRef.afterOpened().subscribe(_ => {
      setTimeout(() => {
        dialogRef.close();
      }, 1800000);
    });
  }

  private deleteReportingServer(item: IReportingServerDto, dialog: MatDialogRef<ConfirmModalComponent>) {
    this.reportingServerHttp.deleteReportingServer(item.serverPartionGuid).subscribe({
      next: data => {
        dialog.close();
        this.snackBar.open(`ReportingServer was deleted.`, 'info')
        this.gridApi.refreshServerSide();
      },
      error: err => {
        dialog.close();
        //this.snackBar.open(err.error, 'error')
      }
    })
  }

  getRowClass(params: any) {
    if (params && params.data && params.data.serverPartionGuid == this.selectedRowId()) {
      return 'bg-hover';
    }
    return '';
  }

  retryFetchData() {
    this.gridApi.retryServerSideLoads();
  }


  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

  protected readonly RowModelType = RowModelType;
}
