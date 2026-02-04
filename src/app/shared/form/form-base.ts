import { BehaviorSubject, Observable } from 'rxjs';

export interface Validator {
  name: string;
  validator: any;
  message: string;
}

export class FormSet {
  title?: string = '';
  fields: FormBase[] = [];
  cssClass?: string = '';
  minWidth?: string = '';
}

export interface FormBase {
  defaultValue?: Observable<any>;
  value?: any | Observable<any>;
  key: string;
  label?: string;
  placeHolder?: string;
  required?: boolean;
  order?: number;
  controlType: string | 'input' | 'button' | 'select' | 'date' | 'dropdown' | 'toggle' | 'textarea' | 'combobox' | 'comboCheckbox' | 'rangeSlider' | 'toggleCheckbox' | 'autocomplete';
  type?: string;
  cssClass?: string;
  autofocus?: boolean;
  gridCssClass?: string;
  onClick?: (...params: any[]) => void;
  onChange?: (...params: any []) => void;
  validators?: Validator[];
  mask?: string;
  maskPrefix?: string;
  maskSuffix?: string;
  dropSpecialCharacters?: boolean;
  showMaskTyped?: boolean;
  autoCompleteService?: (searchText: string) => Observable<any>;
  dropDownColumns?: { headerName?: string; field: string; subTitle?: string }[];
  dropDownValueField?: string;
  dropDownSearchField?: string;
  dropDownDescriptionField?: string;
  disabled?: boolean;
  readonly?: boolean;
  searchable?: boolean;
  multiple?: boolean;
  canMultiSelect?: boolean;
  rows?: number;
  min?: any | Observable<any>;
  max?: any | Observable<any>;
  step?: number;
  thumbLabel?: boolean;
  list?: { value: string | number, label?: string, disabled?: boolean }[];
  list$?: BehaviorSubject<any[]> | Observable<any[]>;
  postFix?: string;
  button?: {
    tooltip?: string,
    icon?: string,
    size?: string,
    type?: 'raised' | 'stroked' | 'flat' | 'icon' | 'FAB' | 'MiniFAB' | 'menu';
    color?: string,
    class?: string
  };
  href?: string;
  hasPasswordStrengthBar?: boolean;
  autocomplete?: string;
  isDisabled?: boolean;
  width?: string;
  height?: string;
  maxWidth?: string;
  minWidth?: string;
  flex?: number | null;
  index?: number;
  searchBoxAnimation?: boolean;
  dateStartView?: 'month' | 'year' | 'multi-year';
  dateSidebar?: 'show' | 'hide';
  onlyNumber?: boolean;
  isPassword?: boolean;
  noSpace?: boolean;
  hasDisabledInput?: boolean;
  disabledInputValue?: string;
  editable?: boolean;
  multipleColor?: string;
  hasMatChip?: boolean;
  inputClass?: string;
  tabCombobox?: {label: string, propertyNameFiltered: string, valueFiltered?: string | number}[];
  parentName?: string;
  toggleValue?: number | string;
  serviceName?: string;
  queryParams?: string;
}

export enum FormControlType {
  Datepicker = 'datepicker',
  Text = 'text',
  Number = 'number',
  Autocomplete = 'autocomplete',
  Multiselect = 'multiselect',
}
