export interface Sort {
  field: string;
  dir: 'asc' | 'desc';
  filterA?: { field: string; value: string; };
  filterB?: { field: string; value: string; };
}

export enum SortDirection {
  Asc = 'asc',
  Desc = 'desc',
}
