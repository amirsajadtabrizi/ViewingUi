export interface IAddRemoveColumn {
  title: string;
  field: string;
  isSelected: boolean;
  isDisabled?: boolean;
}

export interface FilterInfo {
  filterName: string;
  allColumn: IAddRemoveColumn[];
}
