import {Component, HostListener, Input, signal} from '@angular/core';
import {BehaviorSubject, finalize, Subject, takeUntil} from 'rxjs';
import {GridReadyEvent, IServerSideDatasource, IServerSideGetRowsParams} from 'ag-grid-enterprise';
import {AgGridAngular} from 'ag-grid-angular';
import {ColDef} from 'ag-grid-community';

import {AbstractServerSide} from '@shared/ag-grid/abstract-server-side';
import {isEqualTwoObject} from '@shared/utilities';
import {RowModelType} from "@shared/ag-grid/enums";
import {ConfirmModalComponent, ErrorPageComponent, SpinnerOverlayComponent} from '@shared/components';
import {ActionButtonComponent} from '@shared/action-button/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import {SnackBarAdapterService} from '@shared/services';

import {UserHttp} from '@users/services';
import {IUser, IUserFilter} from '@users/models';
import {RoleEnum, UserStatusEnum} from '@users/enums';
import {UserConvertor} from '@users/utilities';
import {UserModal} from '@users/components';
import {Result} from '@shared/enums';
import {Overlay} from '@angular/cdk/overlay';


@Component({
  selector: 'app-user-grid',
  imports: [
    SpinnerOverlayComponent,
    AgGridAngular,
    ErrorPageComponent
  ],
  providers: [UserHttp],
  templateUrl: './user-grid.html',
  styleUrl: './user-grid.scss'
})
export class UserGrid extends AbstractServerSide {
  @Input('filter') set filter(filterValue: IUserFilter) {
    if (filterValue) {
      if(filterValue.hasOwnProperty('isActive')) {
        switch(filterValue.isActive) {
          case UserStatusEnum.All:
            delete filterValue.isActive;
            break;
          case UserStatusEnum.Active:
            filterValue.isActive = true;
            break;
          case UserStatusEnum.InActive:
            filterValue.isActive = false;
            break;
        }
      }
      if(filterValue.hasOwnProperty('roleId')) {
        if(filterValue.roleId === RoleEnum.All) {
          delete filterValue.roleId;
        }
      }
      this._filter$.next(filterValue);
    }
  }
  @Input('refreshGrid') set isRefreshGrid(refreshGridValue: boolean) {
    if(this.gridApi) {
      this.gridApi.refreshServerSide();
      this.gridApi.retryServerSideLoads();
    }
  }
  loading = signal<boolean>(false);
  private _filter$ = new BehaviorSubject<IUserFilter>({});
  filter$ = this._filter$.asObservable();
  private _totalCount$ = new BehaviorSubject<any>(null);
  totalCount$ = this._totalCount$.asObservable();
  destroy$: Subject<boolean> = new Subject<boolean>();
  isRetrying = true;
  innerWidth!: number;
  selectedRowId = signal<any>(null);

  get totalCount() {
    return this._totalCount$.getValue();
  }


  constructor(private userHttpService: UserHttp,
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
    this.filter$.pipe(takeUntil(this.destroy$)).subscribe(filter => {
      this.loading.set(true);
      const dataSource: IServerSideDatasource = {
        getRows: (params: IServerSideGetRowsParams) => {
          params.request = {...params.request, ...{search: filter}}
          this.setRequestOptionalFilter(params.request);
          this.createQueryParams(this.requestModel)
          this.userHttpService.getPagedListUser(this.queryParams).pipe(
            takeUntil(this.destroy$),
            finalize(() => this.loading.set(false))
          ).subscribe({
              next: (data) => {
                if(isEqualTwoObject(filter, this.requestModel.search)) {
                  this._totalCount$.next(data.data.totalCount);
                }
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
              error: (err) => {
                this.isRetrying = false;
                params.fail();
                this._totalCount$.next(0)
              }
            })
        },
      };
      this.gridApi.setGridOption("serverSideDatasource", dataSource);
    })
  }

  createColumnDefs(): void {
    this.columnDefs = [
      {field: 'displayName', pinned: 'left', width: 120, headerName: 'Full Name', valueGetter: p => UserConvertor.emptyString(p.data.displayName)},
      {field: 'username', headerName: 'User Name', valueGetter: p => UserConvertor.emptyString(p.data.username)},
      {field: 'userAppCode', headerName: 'Identification Code', valueGetter: p => UserConvertor.emptyString(p.data.userAppCode)},
      {field: 'roleName', headerName: 'Role', valueGetter: p => UserConvertor.emptyString(p.data.roleName)},
      {field: 'serverPartitionName', headerName: 'Server Name', valueGetter: p => UserConvertor.emptyString(p.data.serverPartitionName)},
      {
        field: 'actions', headerName: 'Actions', resizable: false, cellRenderer: ActionButtonComponent,
        cellRendererParams: (params: any) => {
          let actions: IActionButton[] = [];
          actions = [
            {
              isGridButton: true,
              icon: ActionButtonStyle.grid.icon.Edit,
              tooltip: 'edit',
              cssClass: ActionButtonStyle.grid.cssClass.Edit,
              key: 'EditUser',
              onClick: (e: any) => this.onEditUser(params.data)
            },
            {
              isGridButton: true,
              icon: ActionButtonStyle.grid.icon.Delete,
              tooltip: 'delete',
              cssClass: ActionButtonStyle.grid.cssClass.Delete,
              key: 'DeleteUser',
              onClick: () => this.onDeleteUser(params.data)
            }
          ];
          return { actions };
        },
        width: 100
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

  private onDeleteUser(item: IUser) {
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
        headerTitle: 'Delete User',
        context: `Are you sure you want to delete user ${item.username}?`,
        icon: '#trash-fill',
        fillIcon: 'var(--red)',
        btnCancel: { name: 'No'},
        btnSubmit: { name: 'Yes'},
        onEvent: (data: any) => {

          switch (data.action) {
            case 'confirm':
              this.deleteUser(item, dialogRef);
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

  private onEditUser(item: IUser) {
    this.selectedRowId.set(item.id)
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
      data: {user: item}
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      this.selectedRowId.set(null);
      this.gridApi.redrawRows();
      if (result === Result.Ok) {
        this.snackBar.open('User created successfully.', 'success');
        this.gridApi.refreshServerSide();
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

  private deleteUser(item: IUser, dialog: MatDialogRef<ConfirmModalComponent>) {
    this.userHttpService.deleteUser(item.id, false).subscribe({
      next: data => {
        dialog.close();
        this.snackBar.open(`User ${item.username} was deleted.`, 'info')
        this.gridApi.refreshServerSide();
      },
      error: err => {
        dialog.close();
        this.gridApi.refreshServerSide();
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
