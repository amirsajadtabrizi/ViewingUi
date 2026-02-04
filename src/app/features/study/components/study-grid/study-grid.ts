import {Component, EventEmitter, HostListener, Input, Output, signal} from '@angular/core';
import {AgGridAngular} from "ag-grid-angular";
import {BehaviorSubject, finalize, Subject, takeUntil} from 'rxjs';
import {MatDialog} from '@angular/material/dialog';
import {Overlay} from '@angular/cdk/overlay';
import {
  GetRowIdFunc,
  GridReadyEvent, IRowNode,
  IServerSideDatasource,
  IServerSideGetRowsParams, RowNode,
  RowSelectionOptions, SelectionChangedEvent
} from 'ag-grid-enterprise';
import {ColDef} from 'ag-grid-community';

import {ErrorPageComponent, SpinnerOverlayComponent} from "@shared/components";
import {SnackBarAdapterService} from '@shared/services';
import {isEqualTwoObject} from '@shared/utilities';
import {ActionButtonComponent} from '@shared/action-button/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {AbstractServerSide} from '@shared/ag-grid/abstract-server-side';
import {RowModelType} from '@shared/ag-grid/enums';
import {StudyHttp} from '@study/services';
import {IStudyFilter, IStudyGid} from '@study/models';
import {StudyConvertor} from '@study/utilities';
import {AuthService} from '@core/services';
import {Result} from '@shared/enums';
import {StudyAttachment, StudyRecord, StudySetImagingService} from '@study/components';
import {UserRoleEnum} from '@study/enums';
import {SendTrackingCode} from '@study/components/send-tracking-code/send-tracking-code';

@Component({
  selector: 'app-study-grid',
  imports: [
    AgGridAngular,
    ErrorPageComponent,
    SpinnerOverlayComponent
  ],
  providers: [StudyHttp],
  templateUrl: './study-grid.html',
  styleUrl: './study-grid.scss'
})
export class StudyGrid extends AbstractServerSide {
  @Input('filter') set filter(filterValue: Partial<IStudyFilter>) {
    if (filterValue) {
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
  selectedRowId = signal<any>(null);
  private _filter$ = new BehaviorSubject<Partial<IStudyFilter> | null>(null);
  filter$ = this._filter$.asObservable();
  private _totalCount$ = new BehaviorSubject<any>(null);
  totalCount$ = this._totalCount$.asObservable();
  destroy$: Subject<boolean> = new Subject<boolean>();
  isRetrying = true;
  innerWidth!: number;

  /*getRowId: GetRowIdFunc = (params) => {
    if (params.data.guid != null) {
      return "leaf-" + params.data.guid;
    }
    const rowGroupCols = params.api.getRowGroupColumns();
    const rowGroupColIds = rowGroupCols.map((col) => col.getId()).join("-");
    const thisGroupCol = rowGroupCols[params.level];
    return (
      "group-" +
      rowGroupColIds +
      "-" +
      (params.parentKeys || []).join("-") +
      params.data[thisGroupCol.getColDef().field as keyof IStudyGid]
    );
  };*/
  rowSelection: RowSelectionOptions | "single" | "multiple" = {
    mode: "multiRow",
    /*isRowSelectable: (node: IRowNode<any>): boolean => {
      return node.data;
    },*/
    hideDisabledCheckboxes: true,
    headerCheckbox: false,
  };
  selectionColumnDef: ColDef = {
    pinned: 'left',
    lockPosition: true,
    width: 30,
  };
  selectedStudiesGuId: string[] = [];
  @Output() selectedStudiesGuIdEmitter = new EventEmitter<string[]>();




  get totalCount() {
    return this._totalCount$.getValue();
  }


  constructor(private studyHttpService: StudyHttp,
              public authService: AuthService,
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
      const dataSource: IServerSideDatasource = {
        getRows: (params: IServerSideGetRowsParams) => {
          this.loading.set(true);

          // فقط یک بار ساخت request
          if(filter) {
            this.setRequestOptionalFilter({...params.request, ...{search: filter}});
          } else {
            this.setRequestOptionalFilter(params.request);
          }

          this.createQueryParams(this.requestModel);

          this.studyHttpService.getPagedListStudy(this.queryParams).pipe(
            takeUntil(this.destroy$),
            finalize(() => this.loading.set(false))
          ).subscribe({
            next: (data: any) => {
              const rows = data.data.items;
              const total = data.data.totalCount;   // ✅ مهمترین مقدار

              params.success({
                rowData: rows,
                rowCount: total // ✅ AgGrid خودش تشخیص میده کی تموم شده، نیازی به -1 یا endRow نیست
              });
            },
            error: () => {
              // ❗️ به جای fail → موفقیت با دیتا خالی (برای جلوگیری از لوپ بی‌نهایت)
              params.success({
                rowData: [],
                rowCount: 0
              });
            }
          });
        },
      };

      // ✅ فقط یک بار تنظیم در همینجا
      this.gridApi.setGridOption('serverSideDatasource', dataSource);
    })
  }

  createColumnDefs(): void {
    this.columnDefs = [
      {field: 'patientsName', pinned: 'left', width: 80, headerName: 'Patients Name', valueGetter: p => StudyConvertor.emptyString(p.data.patientsName)},
      {field: 'patientId', headerName: 'Patient Id', valueGetter: p => StudyConvertor.emptyString(p.data.patientId)},
      {field: 'patientsAge', headerName: 'Patients Age', valueGetter: p => StudyConvertor.emptyString(p.data.patientsAge)},
      {field: 'studyDate', headerName: 'Study Date', valueGetter: p => StudyConvertor.dateTimeFormatter(p.data.studyDate)},
      {field: 'serviceName', headerName: 'Service Name', valueGetter: p => StudyConvertor.emptyString(p.data.serviceName)},
      {field: 'typistUser', headerName: 'Typist', valueGetter: p => StudyConvertor.emptyString(p.data.typistUser)},
      {field: 'doctorUser', headerName: 'Doctor', valueGetter: p => StudyConvertor.emptyString(p.data.doctorUser)},
      {field: 'tracingCode', headerName: 'TracingCode', valueGetter: p => StudyConvertor.emptyString(p.data.tracingCode)},
      {
        field: 'actions', pinned: 'right', headerName: 'Actions', cellRenderer: ActionButtonComponent,
        cellRendererParams: (params: any) => {
          let actions: IActionButton[] = [];

          if (this.authService.getUserRole() == UserRoleEnum.SuperAdmin || this.authService.getUserRole() == UserRoleEnum.Typist) {
            actions.push(
              {
                isGridButton: true,
                icon: ActionButtonStyle.grid.icon.Edit,
                tooltip: 'set imagingservice',
                cssClass: ActionButtonStyle.grid.cssClass.Edit,
                key: 'SetImagingService',
                onClick: (e: any) => this.setImagingServiceToStudy(params.data)
              },
              {
                isGridButton: true,
                icon: ActionButtonStyle.grid.icon.AttachSquare,
                tooltip: 'attachment',
                cssClass: ActionButtonStyle.grid.cssClass.Modify,
                //isDisabled: !params.data.hasAttachment,
                key: 'DownloadAttachment',
                onClick: () => this.openAttachmentModal(params.data)
              }
            )
            if(params.data.serviceName && params.data.serviceName !== '') {
              actions.push(
                {
                  isGridButton: true,
                  icon: ActionButtonStyle.grid.icon.Document,
                  tooltip: 'download template',
                  cssClass: ActionButtonStyle.grid.cssClass.History,
                  key: 'DownloadTemplate',
                  onClick: (e: any) => this.downloadTemplate(params.data)
                },
              )
            }
          }

          if (this.authService.getUserRole() == UserRoleEnum.Typist) {
            actions.push(
              {
                isGridButton: true,
                icon: ActionButtonStyle.grid.icon.Volume,
                tooltip: 'listen voice',
                cssClass: ActionButtonStyle.grid.cssClass.View,
                key: 'ListenVoice',
                onClick: (e: any) => this.openRecordVoiceModal(params.data, false)
              }
            )
          }

          if (this.authService.getUserRole() == UserRoleEnum.Radiologist) {
            actions.push(
              {
                isGridButton: true,
                icon: ActionButtonStyle.grid.icon.Microphone,
                tooltip: 'record voice',
                cssClass: ActionButtonStyle.grid.cssClass.Modify,
                key: 'RecordVoice',
                onClick: (e: any) => this.openRecordVoiceModal(params.data)
              }
            )
          }

          if (this.authService.getUserRole() == UserRoleEnum.SuperAdmin || this.authService.getUserRole() == UserRoleEnum.Admin) {
            if(params.data.tracingCode) {
              actions.push(
                {
                  isGridButton: true,
                  icon: ActionButtonStyle.grid.icon.Message,
                  tooltip: 'send tracingCode sms',
                  cssClass: ActionButtonStyle.grid.cssClass.View,
                  key: 'SendTracingCodeSms',
                  onClick: (e: any) => this.openSendSmsModal(params.data)
                }
              )
            } else {
              actions.push(
                {
                  isGridButton: true,
                  icon: ActionButtonStyle.grid.icon.SecuritySafe,
                  tooltip: 'create tracking code',
                  cssClass: ActionButtonStyle.grid.cssClass.View,
                  key: 'CreateTrackingCode',
                  onClick: (e: any) => this.createTrackingCode(params.data)
                }
              )
            }
          }

          params.column.actualWidth = (actions.length * 24) + ((actions.length-1)*8) + 16;

          return { actions };
        },
        initialWidth: this.authService.getUserRole() == UserRoleEnum.SuperAdmin || this.authService.getUserRole() == UserRoleEnum.Typist ? 100 : 80,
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
          minWidth: 80,
        }
    } as ColDef;
  }

  private setImagingServiceToStudy(data: IStudyGid) {
    this.selectedRowId.set(data.guid)
    const dialogRef = this.dialog.open(StudySetImagingService, {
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
      data: data.guid
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      this.selectedRowId.set(null)
      this.gridApi.redrawRows();
      if (result === Result.Ok) {
        this.snackBar.open('Set ImagingService to Study successfully.', 'success');
        this.gridApi.refreshServerSide();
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

  private downloadTemplate(data: IStudyGid) {
    this.selectedRowId.set(data.guid);
    this.loading.set(true);
    this.studyHttpService.downloadTemplate(data.guid)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.loading.set(false)
          this.selectedRowId.set(null)
          this.gridApi.redrawRows();
        })).subscribe({
      /*next: data => {
        this.snackBar.open('Download template successfully.', 'success');
      },
      error: err => {
        this.snackBar.open('Download template encountered an error.', 'error');
      },*/
      next: (response) => {
        const dataType = response.type;
        const binaryData: any[] = [];
        binaryData.push(response);
        const downloadLink = document.createElement('a');

        downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, {type: dataType}));
        downloadLink.setAttribute('download', 'test');
        /*if (fileName != null) {
          downloadLink.setAttribute('download', fileName);
        }*/
        document.body.appendChild(downloadLink);
        downloadLink.click();
        downloadLink.remove();
      },
      error: (err) => {
        this.snackBar.open('Download template encountered an error.', 'error');
      }
    })
  }

  selectedRows(event: SelectionChangedEvent) {
    if(event && event.selectedNodes && event.selectedNodes.length > 0) {
      this.selectedStudiesGuId = event.selectedNodes?.map((item) => {
        return item.data.guid
      })
    } else {
      this.selectedStudiesGuId = [];
    }
    this.selectedStudiesGuIdEmitter.emit(this.selectedStudiesGuId);
  }

  private openAttachmentModal(data: IStudyGid) {
    this.selectedRowId.set(data.guid);
    const dialogRef = this.dialog.open(StudyAttachment, {
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      width: this.innerWidth >= 600 ? '400px' : '100%',
      maxWidth: this.innerWidth >= 600 ? '400px' : '100%',
      autoFocus: false,
      disableClose: true,
      position: {
        top: this.innerWidth >= 600 ? '100px' : '52px',
      },
      panelClass: this.innerWidth >= 600 ? '' : 'full-page-dialog',
      data: data
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      this.selectedRowId.set(null)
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

  private openRecordVoiceModal(data: IStudyGid, isRecord = true) {
    this.selectedRowId.set(data.guid);
    const dialogRef = this.dialog.open(StudyRecord, {
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      width: this.innerWidth >= 600 ? '400px' : '100%',
      maxWidth: this.innerWidth >= 600 ? '400px' : '100%',
      autoFocus: false,
      disableClose: true,
      height: this.innerWidth >= 600 ? '' : 'calc(100% - 52px)',
      maxHeight: this.innerWidth >= 600 ? '890px' : '100%',
      panelClass: this.innerWidth >= 600 ? '' : 'full-page-dialog',
      position: {
        top: this.innerWidth >= 600 ? '' : '52px',
        right: this.innerWidth >= 600 ? '' : '0'
      },
      data: {...data, isRecord}
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      this.selectedRowId.set(null)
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

  private createTrackingCode(data: IStudyGid) {
    this.selectedRowId.set(data.guid);
    this.loading.set(true);
    this.studyHttpService.generateTracingCode(data.guid).pipe(
      takeUntil(this.destroy$),
      finalize(() => {
        this.loading.set(false)
        this.selectedRowId.set(null)
        this.gridApi.redrawRows();
      }),
      ).subscribe({
      next: (response) => {
        this.snackBar.open('Generated tracking code successfully.', 'success');
        this.gridApi.refreshServerSide();
        this.createColumnDefs();
      },
      error: (err) => {
        this.snackBar.open('Generated tracking code encountered an error.', 'error');
      }
    })
  }

  private openSendSmsModal(data: IStudyGid) {
    this.selectedRowId.set(data.guid)
    const dialogRef = this.dialog.open(SendTrackingCode, {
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
      data: data.guid
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      this.selectedRowId.set(null)
      this.gridApi.redrawRows();
      if (result === Result.Ok) {
        this.snackBar.open('Send tracking Code sms successfully.', 'success');
        this.gridApi.refreshServerSide();
      }
      if (result === Result.Error) {
        this.snackBar.open('Send tracking Code sms encountered an error.', 'error');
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
    if (params && params.data && params.data.guid == this.selectedRowId()) {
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
