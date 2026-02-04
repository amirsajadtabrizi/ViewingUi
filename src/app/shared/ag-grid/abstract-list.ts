import { FormGroup } from '@angular/forms';
import {
  ColDef,
  GridApi,
  GridOptions,
  IDatasource,
} from "ag-grid-community";
import {agGridOptions} from "@shared/ag-grid/ag-grid-options";
import {Sort, SortDirection} from "@shared/ag-grid/models";
import {FormSet} from "@shared/form/form-base";

import 'ag-grid-enterprise';
import { LicenseManager } from "ag-grid-enterprise";
LicenseManager.setLicenseKey('DownloadDevTools_COM_NDEwMjM0NTgwMDAwMA==59158b5225400879a12a96634544f5b6');


export abstract class AbstractList {
  // pageSizeList: number[] = agGridPageSizeList.pageNumber;
  columnDefs: ColDef[] = [];
  dataSource!: IDatasource;
  gridApi!: GridApi;
  // gridColumnApi!: ColumnApi;
  // modules: Module[] = AllModules;
  gridOptions: GridOptions = { ...agGridOptions, defaultColDef: { ...agGridOptions.defaultColDef } };
  // requestModel: any = {};
  sort: Sort[] = [{ field: 'created', dir: SortDirection.Desc }];
  formElements: FormSet[] = [];
  form!: FormGroup;
  defaultValue: any;
  rowData!: any[];
  // filterActions: IActionButton[] = [
  //   {
  //     tooltip: 'خروجی PDF',
  //     icon: ActionButtonStyle.filterRow.icon.PDF,
  //     cssClass: ActionButtonStyle.filterRow.cssClass.PDF,
  //     onClick: () => this.exportAsPDF(),
  //     id: 'pdf'
  //   },
  //   {
  //     tooltip: 'خروجی EXCEL',
  //     icon: ActionButtonStyle.filterRow.icon.Excel,
  //     cssClass: ActionButtonStyle.filterRow.cssClass.Excel,
  //     onClick: () => this.exportAsExcel(),
  //     id: 'excel'
  //   }
  // ];
  abstract onGridReady(event: any): void;
  abstract setDatasource(data?: any): void;
  abstract createColumnDefs(event: any): void;
  // FIXME set abstract after refactor
  // exportAsPDF(): void { };
  // FIXME set abstract after refactor
  // exportAsExcel(): void { };
  // onPageSizeChanged(event: any): void {
  //   const pageSize = Number(event.target.value);
  //   this.gridOptions.cacheBlockSize = pageSize;
  //   this.gridApi.onSortChanged();
  //   this.gridApi.paginationSetPageSize(pageSize);
  // }
  // setColumnSizes(exceptColIds: string[] = []) {
  //   const columns = this.gridApi.getColumns()?.filter((i: any) => !exceptColIds.includes(i.colId));
  //   columns?.pop();
  //   this.gridApi.autoSizeColumns(columns!, true);
  //   columns?.forEach((item: any) => this.gridApi.setColumnWidth(item.colId, item.actualWidth - 15));
  // }
  // setRequestOptionalFilter(params: IGetRowsParams): void {
  //   this.requestModel.optionalFilter = {
  //     page: this.gridApi.paginationGetCurrentPage() + 1,
  //     take: this.gridApi.paginationGetPageSize(),
  //     sort: params.sortModel.length > 0 ? params.sortModel.map(item => { return { field: item.colId, dir: item.sort } }) : this.sort
  //   };
  // }
  // enableDisableBtn(btn: string | string[], isDisabled: boolean): void {
  //   if (Array.isArray(btn)) {
  //     btn.forEach(item => {
  //       // @ts-ignore
  //       this.filterActions.find(i => i.id === item).isDisabled = isDisabled;
  //     });
  //     this.filterActions = [...this.filterActions];
  //   } else {
  //     this.filterActions.filter((item) => item.id === btn)[0].isDisabled = isDisabled;
  //     this.filterActions = [...this.filterActions];
  //   }
  // }
  // resetForm(): void {
  //   this.form.reset();
  //   this.form.patchValue({
  //     ...this.defaultValue
  //   });
  // }
  // setForm(form: FormGroup) {
  //   if (!this.form) {
  //     this.form = form;
  //     this.defaultValue = this.form.getRawValue();
  //   }
  // }
}
