import {Observable} from "rxjs";

export interface ITabToggle {
  label: string;
  id?: number;
  isActive?: boolean;
  component?: any;
  tabData$?: Observable<any>;
  value?: number | string;
  badge$?: Observable<number | null>;
}
