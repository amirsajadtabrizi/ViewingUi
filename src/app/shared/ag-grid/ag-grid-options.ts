import {ColDef} from "ag-grid-community";

import {AG_GRID_LOCALE_FA} from "@shared/ag-grid/ag-grid-localization";
import {RowModelType} from "@shared/ag-grid/enums";

export let agGridPageSizeList = {
  pageNumber: [50, 100, 200]
};
export let agGridOptions = {
  rowBuffer: 1000,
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
  //pageSizeList: agGridPageSizeList,
  //localeText: AG_GRID_LOCALE_FA,
  defaultColDef: {
    autoHeaderHeight: true,
    autoHeight: true,
    wrapHeaderText: true,
    resizable: true,
    minWidth: 30,
    sortable: true,
    menuTabs: ['columnsMenuTab'],
    suppressHeaderMenuButton: true,
    unSortIcon: true,
  } as ColDef,
  animateRows: true,
  suppressContextMenu: true,
  enableCellTextSelection: true,
  rowModelType: RowModelType.Infinite,
  maxBlocksInCache: 1,
  pagination: false,
  paginationPageSize: agGridPageSizeList.pageNumber[0],
  // cacheBlockSize: agGridPageSizeList.pageNumber[0],
  // modules: AllModules as Module[],
  // overlayLoadingTemplate: '<span class="ag-overlay-loading-center">در حال گردآوری اطلاعات</span>',
  overlayNoRowsTemplate: '<span class="ag-overlay-loading-center">No Data Found.</span>',
  getRowStyle: (params: any) => {
    if (!params.data) {
      return { visibility: 'hidden' };
    } else {
      return { visibility: 'visible' };
    }
  }
};
