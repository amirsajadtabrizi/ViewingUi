import {ColDef, GridApi, SortModelItem} from "ag-grid-community";
import {IRequestModel, Sort} from "@shared/ag-grid/models";
import {AG_GRID_LOCALE_FA} from "@shared/ag-grid/ag-grid-localization";
import {RowModelType} from "@shared/ag-grid/enums";

export abstract class AbstractServerSide {
  columnDefs: ColDef[] = [];
  gridApi!: GridApi;
  gridOptions = {
    //enableRtl: true,
    icons: {
      // use some strings from group
      groupExpanded:
        '<svg width="12px" height="12px" stroke="var(--icon)" style="margin-left: 8px"><use href="#chevron-up-group"></use></svg>',
      groupContracted:
        '<svg width="12px" height="12px" stroke="var(--icon)" style="margin-left: 8px"><use href="#chevron-down-group"></use></svg>',
      // show on column header when column is sorted ascending
      sortAscending:
        '<svg width="14px" height="14px" stroke="var(--text)"><use href="#arrow-up"></use></svg>',
      // show on column header when column is sorted descending
      sortDescending:
        '<svg width="14px" height="14px" stroke="var(--text)"><use href="#arrow-down"></use></svg>',
      // show on column header when column has no sort, only when enabled with gridOptions.unSortIcon=true
      /*sortUnSort:
        '<svg style="width: calc(100% + 50px)" height="10px"><use href="#line"></use></svg>',*/
      // button to launch enterprise column menu
      menu:
        '<svg width="12px" height="12px" stroke="var(--text)"><use href="#menu"></use></svg>',
      // "go to first" button in pagination controls
      first:
        '<svg><use href="#chevrons-right"></use></svg>',
      // "go to previous" button in pagination controls
      previous:
        '<svg><use href="#chevron-left"></use></svg>',
      // "go to next" button in pagination controls
      next:
        '<svg><use href="#chevron-right"></use></svg>',
      // "go to last" button in pagination controls
      last:
        '<svg><use href="#chevrons-left"></use></svg>',
    },
    //localeText: AG_GRID_LOCALE_FA,
    defaultColDef: {
      wrapHeaderText: true,
      resizable: true,
      minWidth: 30,
      //flex: 1,
      sortable: true,
      menuTabs: [],
      suppressHeaderMenuButton: true,
      //autoHeaderHeight: true,
      //autoHeight: true,
      unSortIcon: true,
    } as ColDef,
    rowHeight: 36,
    enableCellTextSelection: true,
    rowModelType: RowModelType.Infinite,
    suppressContextMenu: true,
    cacheBlockSize: 30,
    cacheOverflowSize: 2,
    maxConcurrentDatasourceRequests: 2,
    infiniteInitialRowCount: 1,
    maxBlocksInCache: 40,
    overlayNoRowsTemplate: '<span class="ag-overlay-loading-center">No Rows To Show</span>',
  }
  requestModel!: IRequestModel;
  queryParams: string = '?';
  sort: Sort | null = null;
  rowData!: any[];
  abstract onGridReady(event: any): void;
  //abstract setDatasource(data?: any): void;
  abstract createColumnDefs(event: any): void;
  setRequestOptionalFilter(params: any): void {
    this.requestModel = {
      page: params.startRow / (params.endRow - params.startRow) + 1,
      pageSize: params.endRow - params.startRow,
      search: params.search ?? null,
      //sort: params.sortModel.length > 0 ? createSortModel(params.sortModel[0]) : this.sort
    };
  }
  createQueryParams(requestModel: IRequestModel) {
    if(!requestModel.search) {
      delete requestModel.search;
    }
    this.queryParams = '?';
    for(let key in requestModel) {
      const typedKey = key as keyof typeof requestModel;
      if(typedKey == 'search' && requestModel[typedKey]) {
        for (let searchKey in requestModel[typedKey]) {
          if(this.queryParams !== '?') {
            this.queryParams += `&${searchKey}=${requestModel[typedKey][searchKey]}`;
          } else {
            this.queryParams += `${searchKey}=${requestModel[typedKey][searchKey]}`;
          }
        }
      } else {
        if(this.queryParams !== '?') {
          this.queryParams += `&${key}=${requestModel[typedKey]}`;
        } else {
          this.queryParams += `${key}=${requestModel[typedKey]}`;
        }
      }
    }
  }
}

function createSortModel(item: SortModelItem): Sort {
  if(item.colId.includes('*')) {
    const fieldArr = String(item.colId).split('*')
    if(fieldArr.length == 2) {
      return { field: fieldArr[0], dir: item.sort, filterA: {field: "tagid",value: fieldArr[1]} }
    } else {
      return { field: fieldArr[0], dir: item.sort, filterA: {field: "tagid",value: fieldArr[1]}, filterB:{field: "modelType",value: fieldArr[2]} }
    }
  } else {
    return { field: item.colId, dir: item.sort }
  }

}
