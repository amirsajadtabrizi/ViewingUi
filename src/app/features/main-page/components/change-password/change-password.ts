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



  constructor(public dialogRef: MatDialogRef<ChangePassword>,
              private mainHttpService: MainHttp,
              private snackBarAdapterService: SnackBarAdapterService) {}

  ngOnInit() {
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
              label: 'Current Password',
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
                  message: "Current password is required!"
                }
              ]
            },
            {
              key: 'newPassword',
              label: 'New Password',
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
                  message: "New password is required!"
                },
                {
                  name: 'minlength',
                  validator: Validators.minLength(8),
                  message: "The new password must be at least 8 characters!"
                },
                {
                  name: 'pattern',
                  validator: Validators.pattern(this.patternPassword),
                  message: "The new password must contain uppercase and lowercase, numbers, and at least one special character such as @ or # or ..."
                }
              ]
            },
            {
              key: 'confirmPassword',
              label: 'Confirm Password',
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
                  message: "Confirm password is required!"
                },
                {
                  name: 'minlength',
                  validator: Validators.minLength(8),
                  message: "The confirm password must be at least 8 characters!"
                },
                {
                  name: 'pattern',
                  validator: Validators.pattern(this.patternPassword),
                  message: "The confirm password must contain uppercase and lowercase, numbers, and at least one special character such as @ or # or ..."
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
            message: "New password is required!"
          }, {
            name: "mustMatch",
            validator: MustMatch(form, 'newPassword', 'confirmPassword'),
            message: "The new password and the confirm password must be the same."
          }, {
            name: 'minlength',
            validator: Validators.minLength(8),
            message: "The new password must be at least 8 characters!"
          }, {
            name: 'pattern',
            validator: Validators.pattern(this.patternPassword),
            message: "The new password must contain uppercase and lowercase, numbers, and at least one special character such as @ or # or ..."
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
            message: "Confirm password is required!"
          },{
            name: "mustMatch",
            validator: MustMatch(form, 'newPassword', 'confirmPassword'),
            message: "The new password and the confirm password must be the same."
          }, {
            name: 'minlength',
            validator: Validators.minLength(8),
            message: "The confirm password must be at least 8 characters!"
          }, {
            name: 'pattern',
            validator: Validators.pattern(this.patternPassword),
            message: "The confirm password must contain uppercase and lowercase, numbers, and at least one special character such as @ or # or ..."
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
        label: 'Submit',
        displayClass:  'w-50',
        cssClass: `${ActionButtonStyle.header.cssClass.Accept} w-100`,
        key: 'SubmitChangePassword',
        isDisabled$: this.disableSubmitButton$,
        onClick: () => this.changePassword(),
      },
      {
        isGridButton: false,
        label: 'Cancel',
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
          this.snackBarAdapterService.open('Your password changed successfully.', 'info');
        },
        error: err => {
          this._disableSubmitButton$.next(false);
          this.snackBarAdapterService.open('Change password encountered an error.', 'error');
        } });
  }

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

}
