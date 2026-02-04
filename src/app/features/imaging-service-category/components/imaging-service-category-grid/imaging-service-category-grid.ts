import {Component, HostListener, Input, signal} from '@angular/core';
import {AgGridAngular} from "ag-grid-angular";
import {finalize, Subject, takeUntil} from 'rxjs';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import {GridReadyEvent} from 'ag-grid-enterprise';
import {ColDef} from 'ag-grid-community';

import {ConfirmModalComponent, ErrorPageComponent, SpinnerOverlayComponent} from "@shared/components";
import {RowModelType} from '@shared/ag-grid/enums';
import {SnackBarAdapterService, UtilityService} from '@shared/services';
import {ActionButtonComponent} from '@shared/action-button/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {AbstractList} from '@shared/ag-grid';

import {IImagingServiceCategoryGrid} from '@imagingServiceCategory/models';
import {ImagingServiceCategoryHttp} from '@imagingServiceCategory/services';
import {Overlay} from '@angular/cdk/overlay';

@Component({
  selector: 'app-imaging-service-category-grid',
  imports: [
    AgGridAngular,
    ErrorPageComponent,
    SpinnerOverlayComponent
  ],
  providers: [ImagingServiceCategoryHttp],
  templateUrl: './imaging-service-category-grid.html',
  styleUrl: './imaging-service-category-grid.scss'
})
export class ImagingServiceCategoryGrid extends AbstractList{
  @Input('refreshGrid') set isRefreshGrid(refreshGridValue: boolean) {
    if(this.gridApi) {
      this.getData();
    }
  }
  loading = signal<boolean>(false);
  errorRequest = signal<boolean>(false);
  destroy$: Subject<boolean> = new Subject<boolean>();
  innerWidth!: number;
  selectedRowId = signal<any>(null);


  constructor(private imagingServiceCategoryHttp: ImagingServiceCategoryHttp,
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
    this.createColumnDefs();
  }

  getData() {
    this.loading.set(true);
    this.errorRequest.set(false);
    this.imagingServiceCategoryHttp.getPagedListImagingServiceCategory().pipe(
      takeUntil(this.destroy$),
      finalize(() => this.loading.set(false)),
    ).subscribe({
      next: data => {
        if(data) {
          if(this.gridApi) {
            this.gridApi.setGridOption('rowData', data)
          }
        }
      },
      error: error => {
        this.errorRequest.set(true);
      }
    })
  }

  onGridReady(params: GridReadyEvent<any>): void {
    this.gridApi = params.api;
    this.getData();
  }

  createColumnDefs(): void {
    this.columnDefs = [
      {field: 'value', headerName: 'CategoryName', valueGetter: p => UtilityService.emptyString(p.data.value)},
      {
        field: 'actions', headerName: 'Actions', resizable: false, cellRenderer: ActionButtonComponent,
        cellRendererParams: (params: any) => {
          let actions: IActionButton[] = [];
          actions = [
            {
              isGridButton: true,
              icon: ActionButtonStyle.grid.icon.Delete,
              tooltip: 'delete',
              cssClass: ActionButtonStyle.grid.cssClass.Delete,
              key: 'DeleteImagingServiceCategory',
              onClick: () => this.onDeleteImagingServiceCategory(params.data)
            }
          ];
          return { actions };
        }
      },
    ]
  }

  override setDatasource(data?: any) {}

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

  private onDeleteImagingServiceCategory(item: IImagingServiceCategoryGrid) {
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
        context: `Are you sure you want to delete ${item.value}?`,
        icon: '#trash-fill',
        fillIcon: 'var(--red)',
        btnCancel: { name: 'No'},
        btnSubmit: { name: 'Yes'},
        onEvent: (data: any) => {

          switch (data.action) {
            case 'confirm':
              this.deleteImagingServiceCategory(item, dialogRef);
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

  private deleteImagingServiceCategory(item: IImagingServiceCategoryGrid, dialog: MatDialogRef<ConfirmModalComponent>) {
    this.imagingServiceCategoryHttp.deleteImagingServiceCategory(item.id).subscribe({
      next: data => {
        dialog.close();
        this.snackBar.open(`ImagingServiceCategory ${item.value} was deleted.`, 'info')
        this.getData();
      },
      error: err => {
        dialog.close();
        //this.snackBar.open(err.error, 'error')
      }
    })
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
