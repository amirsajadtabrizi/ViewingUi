import {Component, Inject, signal} from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {
  BehaviorSubject,
  catchError, combineLatest, finalize,
  forkJoin, iif,
  lastValueFrom,
  Observable,
  of,
  Subject, switchMap,
  take,
  takeUntil,
  tap
} from 'rxjs';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

import {FormComponent} from '@shared/form/components';
import {ActionButtonComponent} from '@shared/action-button/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {
  FormSet} from '@shared/form';
import {SnackBarAdapterService} from '@shared/services';
import {Result} from '@shared/enums';
import {DateTime, EnumTools} from '@shared/utilities';
import {AuthService} from '@core/services';

import {IUser} from '@users/models';
import {RoleEnum} from '@users/enums';
import {UserHttp} from '@users/services';
import {DraggableDirective} from '@shared/directives';
import {RouteTags} from '@core/enums';
import {SpinnerOverlayComponent} from '@shared/components';

@Component({
  selector: 'app-user-modal',
  imports: [
    FormComponent,
    ActionButtonComponent,
    DraggableDirective,
    SpinnerOverlayComponent
  ],
  providers: [UserHttp],
  templateUrl: './user-modal.html',
  styleUrl: './user-modal.scss'
})
export class UserModal {
  isEditMode = false;
  user?: IUser;
  title = '';
  icon!: string;
  currentUserRole!: number;
  footerActions!: IActionButton[];
  userFormElements!: FormSet[];
  formGroup!: FormGroup;
  destroy$: Subject<boolean> = new Subject<boolean>();
  private _disableSubmitButton$ = new BehaviorSubject<boolean>(false);
  disableSubmitButton$: Observable<boolean> = this._disableSubmitButton$.asObservable();
  password!: string;
  repeatedPassword!: string;
  enumMap: any = {};
  private _reportingServers$: BehaviorSubject<any> = new BehaviorSubject([]);
  reportingServers$: Observable<any[]> = this._reportingServers$.asObservable();

  patternPassword = '(?=.*\\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#\$%\^\&*\)\(+=]).*';
  patternMobileNumber = '^0\\d{10}$';

  loading = signal<boolean>(false);

  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
              public dialogRef: MatDialogRef<UserModal>,
              private authService: AuthService,
              private snackbar: SnackBarAdapterService,
              private userHttpService: UserHttp) {}

  get reportingServers() {
    return this._reportingServers$.value;
  }

  ngOnInit(): void {
    this.currentUserRole = Number(this.authService.getUserRole());
    if (this.data != undefined && this.data.user != undefined) {
      this.user = this.data.user;
      this.title = 'Edit User';
      this.icon = '#user-edit'
    } else {
      this.title = 'Add User';
      this.icon = '#user-add'
    }

    this.isEditMode = this.user != undefined;
    if(this.data && this.data.user && this.data.user.id) {
      this.loading.set(true);
      this.userHttpService.findUser(this.data.user?.id).pipe(
        tap((data: any) => {
          this.data.user = {...this.data.user, ...data};
          this.user = this.data.user;
        }),
        catchError((err) => {
          return of(null);
        }),
        switchMap((data: any) =>
          iif(
            () => data !== null && data.reportingServerId,
            this.userHttpService.findReportingServer(this.data.user.reportingServerId),
            of(null)
          )
        ),
        finalize(() => this.loading.set(false))
      ).subscribe({
        next: server => {
          if(server) {
            const reportingServer = {serverPartionGuid: server.id, name: server.name ? server.name : ''};
            this.makeUserFormElement(reportingServer);
          } else {
            this.makeUserFormElement();
          }
        },
        error: error => {
          this.makeUserFormElement();
        }
      })
    } else {
      this.makeUserFormElement();
    }

    this.setFooterActions();
  }

  private async makeUserFormElement(reportingServerId?: any) {
    this.userFormElements = [
      {
        cssClass: 'd-flex-column',
        fields:
          [
            {
              key: 'firstName',
              label: 'First Name',
              controlType: 'input',
              value: this.data.user ? this.data.user.firstName : null,
              gridCssClass: 'd-flex-row label-30',
              width: '100%',
              placeHolder: 'please enter first name ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "FirstName is required!"
                }
              ]
            },
            {
              key: 'lastName',
              label: 'Last Name',
              controlType: 'input',
              gridCssClass: 'd-flex-row label-30',
              value: this.data.user ? this.data.user.lastName : null,
              width: '100%',
              placeHolder: 'please enter lastName ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "LastName is required!"
                }
              ]
            },
            {
              key: 'username',
              label: 'Username',
              controlType: 'input',
              gridCssClass: 'd-flex-row label-30',
              value: this.data.user ? this.data.user.username : null,
              width: '100%',
              placeHolder: 'please enter username ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "Username is required!"
                }
              ]
            },
            {
              key: 'password',
              label: 'password',
              controlType: 'input',
              type: 'password',
              isPassword: true,
              noSpace: true,
              gridCssClass: 'd-flex-row label-30 special-height-error',
              width: '100%',
              placeHolder: 'please enter password ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "password is required!"
                },
                /*{
                  name: 'minlength',
                  validator: Validators.minLength(8),
                  message: "The password must be at least 8 characters!"
                },
                {
                  name: 'pattern',
                  validator: Validators.pattern(this.patternPassword),
                  message: "The password must contain uppercase and lowercase, numbers, and at least one special character such as @ or # or ..."
                }*/
              ]
            },
            {
              key: 'userAppCode',
              label: 'User Code',
              controlType: 'input',
              type: 'number',
              gridCssClass: 'd-flex-row label-30',
              value: this.data.user ? this.data.user.userAppCode : null,
              width: '100%',
              placeHolder: 'please enter User code ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "User Code is required!"
                }
              ]
            },
            {
              key: 'roleId',
              label: 'Role',
              gridCssClass: 'd-flex-row label-30',
              width: '100%',
              controlType: 'select',
              value: this.data.user ? this.data.user.roleId : null,
              placeHolder: 'please select role ...',
              dropDownValueField: 'value',
              dropDownDescriptionField: 'label',
              list: EnumTools.convertEnumToArray(RoleEnum, '', '', false)
                .filter((item) => item.id !== RoleEnum.All)
                .map(m => {
                  return {value: m.id, label: m.name};
                }),
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "Role is required!"
                }
              ]
            },
            {
              key: 'reportingServerId',
              label: 'Reporting Server',
              gridCssClass: 'd-flex-row label-30',
              width: '100%',
              controlType: 'autocomplete',
              value: reportingServerId ? reportingServerId : null,
              placeHolder: 'please select server name ...',
              dropDownValueField: 'serverPartionGuid',
              dropDownDescriptionField: 'name',
              serviceName: `${RouteTags.ReportingServer}GetPagedList?`,
              queryParams: 'page=1&pageSize=10&serverName=',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "server partition is required!"
                }
              ]
              /*disabled: !(this.reportingServers && this.reportingServers.length),
              list$: this.reportingServers$,
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "Reporting Server is required!"
                }
              ]*/
            },
            {
              key: 'downloadlimitationDate',
              label: 'Download Limitation',
              controlType: 'date',
              gridCssClass: 'd-flex-row label-30',
              value: this.data.user ? new Date(`${this.data.user.downloadlimitationDate}T00:00:00`) : null,
              width: '100%',
              placeHolder: 'please select limitation ...',
              //dateStartView: 'multi-year',
              //dateSidebar: 'hide'
            },
            {
              key: 'systemCode',
              label: 'System Code',
              controlType: 'input',
              value: this.data.user ? this.data.user.systemCode : null,
              gridCssClass: 'd-flex-row label-30',
              width: '100%',
              placeHolder: 'please enter system code ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "SystemCode is required!"
                }
              ]
            },
            {
              key: 'mobileNumber',
              label: 'Mobile Number',
              controlType: 'input',
              noSpace: true,
              value: this.data.user ? this.data.user.mobileNumber : null,
              gridCssClass: 'd-flex-row label-30',
              width: '100%',
              placeHolder: 'please enter mobile number ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "Mobile Number is required!"
                },
                {
                  name: 'pattern',
                  validator: Validators.pattern(this.patternMobileNumber),
                  message: "The mobile number is invalid!"
                }
              ]
            },
            {
              key: 'isActive',
              label: 'isActive',
              gridCssClass: 'd-flex-row label-30',
              width: '100%',
              controlType: 'toggle',
              value: this.data.user ? this.data.user.isActive : false,
              //disabled: this.data.user && this.data.user.role !== UserRole.Analyst
            },
          ]
      }
    ];
    /*this.enumMap = await lastValueFrom(this.getEnumMap().pipe(take(1), takeUntil(this.destroy$)));
    if(this.enumMap &&
      this.enumMap.reportingServers &&
      this.enumMap.reportingServers.length > 0 && this.formGroup) {
      this.formGroup.get('reportingServerId')?.enable();
      this._reportingServers$.next(this.enumMap.reportingServers);
    }*/
  }

  getEnumMap(){
    const reportingServers = this.userHttpService.getReportingServer().pipe(
      catchError(error => of(null))
    );
    return forkJoin<{ reportingServers: any}>({reportingServers: reportingServers});
  }

  getForm(form: FormGroup): void {
    this.formGroup = form;
  }

  setFooterActions() {
    this.footerActions = [
      {
        isGridButton: false,
        label: 'Submit',
        cssClass: ActionButtonStyle.header.cssClass.Add,
        key: 'SubmitUser',
        isDisabled$: this.disableSubmitButton$,
        onClick: () => this.submit(),
      },
      {
        isGridButton: false,
        label: 'Cancel',
        cssClass: ActionButtonStyle.header.cssClass.Cancel,
        key: 'CancelUser',
        onClick: () => this.closeDialog()
      }
    ]
  }

  private submit() {
    this.formGroup.markAllAsTouched();
    for(let i in this.formGroup.value) {
      if((this.formGroup.get(i)?.value == null || this.formGroup.get(i)?.value == undefined)  && i !== 'isActive') {
        this.formGroup.get(i)?.setValue('')
      }
    }

    if (this.formGroup.invalid) {
      return;
    }

    const dlDate = DateTime.gregorianToPersianObject(this.formGroup.value.downloadlimitationDate);
    //const dayOfWeek = new Date(this.formGroup.value.downloadlimitationDate).getDay();

    this.formGroup.value.downloadlimitationDate = this.formGroup.value.downloadlimitationDate.toISOString().split('T')[0] //`${dlDate?.year}-${dlDate?.month}-${dlDate?.day}` //{...downloadlimitationDate, ...{dayOfWeek: dayOfWeek}};
    this.formGroup.value.reportingServerId = this.formGroup.value.reportingServerId.serverPartionGuid;

    if(typeof this.formGroup.value.userAppCode == 'string'){
      this.formGroup.value.userAppCode = Number(this.formGroup.value.userAppCode)
    }

    let request;
    if (!this.data.user) {
      request = this.userHttpService.createUser(this.formGroup.value)
    } else {
      request = this.userHttpService.updateUser({...this.data.user, ...this.formGroup.value})
    }
    this._disableSubmitButton$.next(true);
    request.subscribe({
      next: data => {
        this._disableSubmitButton$.next(false);
        this.closeDialog(Result.Ok);
      }, error: err => {
        this._disableSubmitButton$.next(false);
        this.closeDialog(Result.Error);
      }
    });
  }

  closeDialog(type?: Result) {
    const result = type === undefined ? Result.Cancel : type;
    this.dialogRef.close(result)
    this.formGroup.reset()
  }

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }
}
