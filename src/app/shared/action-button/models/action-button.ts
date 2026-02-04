import {Observable} from "rxjs";

export interface IActionButton {
  tooltip?: string | undefined;
  tooltipPosition?: 'below'| 'above'| 'left'| 'right' | undefined;
  icon?: string;
  cssClass: string;
  btnClass?: string;
  link?: string;
  isHidden?: boolean;
  onClick?: (event: any) => void;
  key?: string;
  label?: string;
  iconWidth?: string;
  isDisabled?: boolean;
  id?: string;
  queryParams?: Object;
  isJustText?: boolean;
  target?: string;
  displayClass?: string;
  iconClass?: string;
  isGridButton?: boolean;
  isDisabled$?: Observable<boolean>,
  tooltip$?: Observable<string>,
  badge$?: Observable<number>,
  defaultClass?: string
}

export enum HeaderButtonStyle {
  Add = 'btn-primary mr-2',
  AddCircle = 'btn-primary mr-2',
  Preview = 'btn-primary',
  Back = 'btn btn-sm btn-primary mr-2',
  Cancel = 'btn-danger mr-2',
  Alert = 'btn btn-sm btn-warning mr-2',
  Accept = 'btn-primary-fill',
  PurpleAdd = 'btn-purple mr-2',
  AssignFill = 'btn-primary-svg-fill'
}

export enum HeaderButtonIcon {
  Add = '#plus',
  AddGroup = '#add-group',
  Preview = '#preview',
  Back = '#double-chevron',
  AddCircle = '#add-circle',
  ArchiveTickLinear = '#archive-tick-linear',
  Reload = '#repeat',
  Star = '#star',
  AddUser = '#user-add',
}

export enum FilterRowButtonStyle {
  Lock = 'text-secondary p-0 ml-1',
  Unlock = 'text-warning p-0 ml-1',
  Confirm = 'text-info p-0 ml-1',
  Finalize = 'text-success p-0 ml-1',
  Print = 'text-secondary p-0 ml-1',
  Edit = 'text-warning p-0 ml-1',
  Delete = 'text-danger p-0 ml-1',
  PDF = 'text-danger p-0 ml-1',
  Excel = 'text-success p-0 ml-1',
  RealtimePrtfolio = 'text-info p-0 ml-1',
  Download = 'text-secondary p-0 ml-1',
  ContractActivation = 'text-primary p-0 ml-1',
  ChangePassword = 'text-info p-0 ml-1',
  Reject = 'text-danger p-0 ml-1',
  Reorder = 'text-info p-0 ml-1',
  Priority = 'text-primary p-0 ml-1',
  ArrowRight = 'text-secondary p-0 ml-1',
  DoubleChevron = 'text-secondary p-0 ml-1',
  DoubleChevronRight = 'text-secondary p-0 ml-1',
  ChevronLeft = 'text-secondary p-0 ml-1',
  ChevronRigth = 'text-secondary p-0 ml-1',
  Add = 'text-success p-0 ml-1'
}

export enum FilterRowButtonIcon {
  Lock = '#lock',
  Unlock = '#unlock',
  Confirm = '#checked-circle',
  Finalize = '#double-check',
  Print = '#print',
  Edit = '#edit',
  Delete = '#trash',
  PDF = '#pdf',
  Excel = '#excel',
  RealtimePrtfolio = '#pie-chart',
  Download = '#download',
  ContractActivation = '#activity',
  ChangePassword = '#repeat',
  Reject = '#close',
  Reorder = '#reload',
  Priority = '#priority',
  ArrowRight = '#arrow-right',
  DoubleChevron = '#double-chevron',
  DoubleChevronRight = '#double-chevron-right',
  ChevronLeft = '#chevron-left',
  ChevronRigth = '#chevron-right',
  Add = '#add',
  Info = '#info'
}

export enum GridButtonStyle {
  Delete = 'text-danger',
  Edit = 'text-primary',
  Doctor = 'fill-doctor',
  Pics = 'text-pics',
  Icon = 'text-icon',
  Download = 'text-info p-0',
  Reorder = 'text-info p-0',
  View = 'text-turquoise',
  Approve = 'text-success',
  Modify = 'text-purple',
  Persons = 'text-info p-0',
  ContractActivation = 'text-primary p-0',
  Confirm = 'text-info',
  Reject = '#close',
  History = 'text-warning',
  Finalize = 'text-success',
  ChangePassword = 'text-info p-0',
  Info = 'text-info',
  Turquoise = 'text-turquoise',
  Upload = 'text-info p-0',
  Repeat = 'text-success p-0',
  Copy = 'text-info p-0',
  Add = 'text-success p-0',
  PDF = 'text-danger p-0',
  Excel = 'text-success p-0',
  Attach = 'text-warning',
  AttachSquare = 'text-primary',
  CheckBoxSquare = 'text-primary-fill',
  CheckBoxCircle = 'text-success-fill',
  Active = 'text-success-fill',
  InActive = 'text-danger-fill',
  List = 'text-info',
  Migrate = 'text-turquoise',
  Text = 'text-text'
}

export enum GridButtonIcon {
  Delete = '#trash',
  Edit = '#edit',
  UserDoctor = '#user-doctor',
  UserEdit = '#user-edit',
  Export = '#export',
  Download = '#download',
  Reorder = '#reload',
  View = '#eye',
  Approve = '#tick-square',
  Modify = '#edit-2',
  Persons = '#persons',
  ContractActivation = '#activity',
  Confirm = '#checked-circle',
  Reject = '#close',
  History = '#back-square',
  Finalize = '#double-check',
  ChangePassword = '#repeat',
  Info = '#info',
  InfoCircle = '#info-circle',
  Upload = '#upload',
  Repeat = '#repeat',
  Copy = '#copy',
  Search = '#search',
  CheckBoxBlank = '#check-box-blank',
  CheckBoxChecked = '#check-box-checked',
  Add = '#add',
  PDF = '#pdf',
  Excel = '#excel',
  Attach = '#attach',
  AttachSquare = '#attach-square',
  TickSquareFill = '#tick-square-fill-sp',
  SquareFill = '#square-fill-sp',
  TickCircleFill = '#tick-circle-fill-sp',
  CircleFill = '#circle-fill-sp',
  Active = '#tick-circle-fill-sp',
  InActive = '#close-circle-fill-sp',
  List = '#task-square',
  Migrate = '#recovery-convert',
  Key = '#key',
  ArrowLeft = '#arrow-left-grid',
  Document = '#document-text',
  UploadDocument = '#document-upload',
  Microphone = '#microphone',
  SecuritySafe = '#security-safe',
  Message = '#message',
  Volume= '#volume'
}

export enum FormButtonStyle {
  ResetSearch = 'btn btn-outline-secondary',
  Search = 'btn btn-primary',
  Submit = 'btn btn-success',
  Cancel = 'btn btn-secondary'
}

export enum FormButtonGridStyle {
  ResetSearch = 'col-2 mr-auto',
  Search = 'col-2',
  Submit = 'col-2 mr-auto'
}

export const ActionButtonStyle = {
  header: {
    icon: HeaderButtonIcon,
    cssClass: HeaderButtonStyle
  },
  filterRow: {
    icon: FilterRowButtonIcon,
    cssClass: FilterRowButtonStyle
  },
  grid: {
    icon: GridButtonIcon,
    cssClass: GridButtonStyle
  },
  form: {
    cssClass: FormButtonStyle,
    gridCssClass: FormButtonGridStyle
  }
};
