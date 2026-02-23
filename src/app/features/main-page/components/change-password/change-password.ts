import { Component } from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {BehaviorSubject, Observable, Subject, takeUntil} from 'rxjs';
import {MatDialogRef} from '@angular/material/dialog';

import {ActionButtonStyle, IActionButton} from '@app/shared/action-button/models';
import {FormSet, MustMatch} from '@shared/form';
import {AuthService} from '@core/services';
import { SnackBarAdapterService } from '@app/shared/services';
import {Result} from '@shared/enums';
import {MainHttp} from '@mainPage/services';
import {FormComponent} from '@shared/form/components';
import {ActionButtonComponent} from '@shared/action-button/components';
import {DraggableDirective} from '@shared/directives';

@Component({
  selector: 'app-change-password',
  imports: [
    FormComponent,
    ActionButtonComponent,
    DraggableDirective
  ],
  templateUrl: './change-password.html',
  styleUrl: './change-password.scss'
})
export class ChangePassword {
  changePasswordFormElements!: FormSet[];
  formGroup!: FormGroup;
  footerActions!: IActionButton[];
  private _disableSubmitButton$ = new BehaviorSubject<boolean>(false);
  disableSubmitButton$: Observable<boolean> = this._disableSubmitButton$.asObservable();
  destroy$: Subject<boolean> = new Subject<boolean>();
  setPassword = false;
  setconfirmPassword = false;
  patternPassword = '(?=.*\\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#\$%\^\&*\)\(+=]).*';
  isUserRole = false;



  constructor(public dialogRef: MatDialogRef<ChangePassword>,
              private authService: AuthService,
              private mainHttpService: MainHttp,
              private snackBarAdapterService: SnackBarAdapterService) {}

  ngOnInit() {
    this.isUserRole = (this.authService.getUserRole() || '').toLowerCase() === 'user';
    this.makeChangePasswordFormElements();
    this.setFooterActions()
  }

  makeChangePasswordFormElements() {
    this.changePasswordFormElements = [
      {
        cssClass: 'password-field',
        fields:
          [
            {
              key: 'oldPassword',
              label: this.t('currentPassword'),
              gridCssClass: 'd-flex-column mt-label-0',
              width: '100%',
              maxWidth: '270px',
              controlType: 'input',
              type: 'password',
              isPassword: true,
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: this.t('currentPasswordRequired')
                }
              ]
            },
            {
              key: 'newPassword',
              label: this.t('newPassword'),
              gridCssClass: 'd-flex-column mt-label-0 special-height-error',
              width: '100%',
              maxWidth: '270px',
              controlType: 'input',
              type: 'password',
              isPassword: true,
              noSpace: true,
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: this.t('newPasswordRequired')
                },
                {
                  name: 'minlength',
                  validator: Validators.minLength(8),
                  message: this.t('newPasswordMinLength')
                },
                {
                  name: 'pattern',
                  validator: Validators.pattern(this.patternPassword),
                  message: this.t('newPasswordPattern')
                }
              ]
            },
            {
              key: 'confirmPassword',
              label: this.t('confirmPassword'),
              gridCssClass: 'd-flex-column mt-label-0 special-height-error',
              width: '100%',
              maxWidth: '270px',
              controlType: 'input',
              type: 'password',
              isPassword: true,
              noSpace: true,
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: this.t('confirmPasswordRequired')
                },
                {
                  name: 'minlength',
                  validator: Validators.minLength(8),
                  message: this.t('confirmPasswordMinLength')
                },
                {
                  name: 'pattern',
                  validator: Validators.pattern(this.patternPassword),
                  message: this.t('confirmPasswordPattern')
                }
              ]
            },
          ]
      }
    ];
  }

  getForm(form: FormGroup): void {
    this.formGroup = form;
    form.get('newPassword')?.setValidators([Validators.required, Validators.minLength(8), Validators.pattern(this.patternPassword), MustMatch(form, 'newPassword', 'confirmPassword')]);
    form.get('confirmPassword')?.setValidators([Validators.required, Validators.minLength(8), Validators.pattern(this.patternPassword), MustMatch(form, 'newPassword', 'confirmPassword')]);
    form.controls['newPassword'].valueChanges.pipe(takeUntil(this.destroy$)).subscribe((password: any) => {
      if (password) {
        const validationMustMatchPassword: any[] =
          [{
            name: "required",
            validator: Validators.required,
            message: this.t('newPasswordRequired')
          }, {
            name: "mustMatch",
            validator: MustMatch(form, 'newPassword', 'confirmPassword'),
            message: this.t('passwordMatch')
          }, {
            name: 'minlength',
            validator: Validators.minLength(8),
            message: this.t('newPasswordMinLength')
          }, {
            name: 'pattern',
            validator: Validators.pattern(this.patternPassword),
            message: this.t('newPasswordPattern')
          }]
        const passwordField = this.changePasswordFormElements[0].fields.find((field) => field.key === 'newPassword');
        if (passwordField) {
          passwordField.validators = validationMustMatchPassword
        }

        if (password !== form.get('confirmPassword')?.value) {
          this.setconfirmPassword = true
        }

        if (password == form.get('confirmPassword')?.value && this.setPassword) {
          this.setconfirmPassword = false
          form.get('confirmPassword')?.setValue(password)
        }
      }
    })

    form.controls['confirmPassword'].valueChanges.pipe(takeUntil(this.destroy$)).subscribe((confirmPassword: any) => {
      if (confirmPassword) {
        const validationMustMatchPassword: any[] =
          [{
            name: "required",
            validator: Validators.required,
            message: this.t('confirmPasswordRequired')
          },{
            name: "mustMatch",
            validator: MustMatch(form, 'newPassword', 'confirmPassword'),
            message: this.t('passwordMatch')
          }, {
            name: 'minlength',
            validator: Validators.minLength(8),
            message: this.t('confirmPasswordMinLength')
          }, {
            name: 'pattern',
            validator: Validators.pattern(this.patternPassword),
            message: this.t('confirmPasswordPattern')
          }]
        const confirmPasswordField = this.changePasswordFormElements[0].fields.find((field) => field.key === 'confirmPassword');
        if(confirmPasswordField) {
          confirmPasswordField.validators = validationMustMatchPassword
        }

        if (confirmPassword !== form.get('newPassword')?.value) {
          this.setPassword = true
        }

        if (confirmPassword == form.get('newPassword')?.value && this.setconfirmPassword) {
          this.setPassword = false
          form.get('newPassword')?.setValue(confirmPassword)

        }

      }
    })
  }

  setFooterActions() {
    this.footerActions = [
      {
        isGridButton: false,
        label: this.t('submit'),
        displayClass:  'w-50',
        cssClass: `${ActionButtonStyle.header.cssClass.Accept} w-100`,
        key: 'SubmitChangePassword',
        isDisabled$: this.disableSubmitButton$,
        onClick: () => this.changePassword(),
      },
      {
        isGridButton: false,
        label: this.t('cancel'),
        displayClass:  'w-50',
        cssClass: `${ActionButtonStyle.header.cssClass.Cancel} w-100`,
        key: 'CancelChangePassword',
        onClick: () => this.closeDialog()
      }
    ]
  }

  closeDialog(type?: Result) {
    const result = type === undefined ? Result.Cancel : type;
    this.dialogRef.close(result)
    this.formGroup.reset()
  }

  changePassword() {
    this.formGroup.markAllAsTouched();
    for(let i in this.formGroup.value) {
      if(this.formGroup.get(i)?.value == null || this.formGroup.get(i)?.value == undefined) {
        this.formGroup.get(i)?.setValue('')
      }
    }
    if (this.formGroup.invalid) {
      return;
    }
    this.mainHttpService.changePassword(this.formGroup.value)
      .subscribe({
        next: data => {
          this._disableSubmitButton$.next(false);
          this.closeDialog(Result.Ok);
          this.snackBarAdapterService.open(this.t('changePasswordSuccess'), 'info');
        },
        error: err => {
          this._disableSubmitButton$.next(false);
          this.snackBarAdapterService.open(this.t('changePasswordError'), 'error');
        } });
  }

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

  t(key: string): string {
    if (!this.isUserRole) {
      const en: Record<string, string> = {
        modalTitle: 'Change Password',
        modalText: 'Please enter your current password and then select your new password.',
        currentPassword: 'Current Password',
        currentPasswordRequired: 'Current password is required!',
        newPassword: 'New Password',
        newPasswordRequired: 'New password is required!',
        newPasswordMinLength: 'The new password must be at least 8 characters!',
        newPasswordPattern: 'The new password must contain uppercase and lowercase, numbers, and at least one special character such as @ or # or ...',
        confirmPassword: 'Confirm Password',
        confirmPasswordRequired: 'Confirm password is required!',
        confirmPasswordMinLength: 'The confirm password must be at least 8 characters!',
        confirmPasswordPattern: 'The confirm password must contain uppercase and lowercase, numbers, and at least one special character such as @ or # or ...',
        passwordMatch: 'The new password and the confirm password must be the same.',
        submit: 'Submit',
        cancel: 'Cancel',
        changePasswordSuccess: 'Your password changed successfully.',
        changePasswordError: 'Change password encountered an error.'
      };
      return en[key] ?? key;
    }

    const fa: Record<string, string> = {
      modalTitle: 'تغییر رمز عبور',
      modalText: 'لطفا رمز عبور فعلی را وارد کنید و سپس رمز عبور جدید خود را انتخاب کنید.',
      currentPassword: 'رمز عبور فعلی',
      currentPasswordRequired: 'رمز عبور فعلی الزامی است!',
      newPassword: 'رمز عبور جدید',
      newPasswordRequired: 'رمز عبور جدید الزامی است!',
      newPasswordMinLength: 'رمز عبور جدید باید حداقل ۸ کاراکتر باشد!',
      newPasswordPattern: 'رمز عبور جدید باید شامل حروف بزرگ و کوچک، عدد و حداقل یک کاراکتر خاص مانند @ یا # باشد.',
      confirmPassword: 'تکرار رمز عبور',
      confirmPasswordRequired: 'تکرار رمز عبور الزامی است!',
      confirmPasswordMinLength: 'تکرار رمز عبور باید حداقل ۸ کاراکتر باشد!',
      confirmPasswordPattern: 'تکرار رمز عبور باید شامل حروف بزرگ و کوچک، عدد و حداقل یک کاراکتر خاص مانند @ یا # باشد.',
      passwordMatch: 'رمز عبور جدید و تکرار آن باید یکسان باشند.',
      submit: 'ثبت',
      cancel: 'انصراف',
      changePasswordSuccess: 'رمز عبور با موفقیت تغییر کرد.',
      changePasswordError: 'خطا در تغییر رمز عبور.'
    };
    return fa[key] ?? key;
  }

}
