import {Sort} from './ag-grid-sort.model';

export interface IRequestModel {
  page: number;
  pageSize: number;
  sort?: Sort | null;
  search?: any;
}
