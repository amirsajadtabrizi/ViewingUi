import { Component, signal } from '@angular/core';
import { FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BehaviorSubject, finalize, Subject, Subscription, takeUntil } from 'rxjs';

import { AuthService } from '@core/services';
import { ActionButtonComponent } from '@shared/action-button/components';
import { ActionButtonStyle, IActionButton } from '@shared/action-button/models';
import { SpinnerOverlayComponent } from '@shared/components';
import { FormSet } from '@shared/form';
import { FormComponent } from '@shared/form/components';
import { SnackBarAdapterService } from '@shared/services';

type ForgotPasswordStep = 'request-otp' | 'verify-otp' | 'reset-password';

@Component({
  selector: 'app-forgot-password',
  imports: [
    ActionButtonComponent,
    FormComponent,
    SpinnerOverlayComponent,
  ],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss'
})
export class ForgotPassword {
  private static readonly PASSWORD_COMPLEXITY_REGEX =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/;

  footerActions!: IActionButton[];
  formElements!: FormSet[];
  formGroup!: FormGroup;
  loading = signal<boolean>(false);
  step: ForgotPasswordStep = 'request-otp';

  private destroy$ = new Subject<boolean>();
  private resetToken = '';
  private resetPasswordDisabled$ = new BehaviorSubject<boolean>(true);
  private resetFormSubscription?: Subscription;

  constructor(
    private authService: AuthService,
    private snackBar: SnackBarAdapterService,
    private router: Router
  ) {}

  ngOnInit() {
    this.makeFormElements();
    this.setFooterActions();
  }

  makeFormElements(mobileValue?: string) {
    if (this.step === 'request-otp') {
      this.formElements = [
        {
          cssClass: 'd-flex-column',
          fields: [
            {
              key: 'mobile',
              controlType: 'input',
              type: 'tel',
              gridCssClass: 'd-flex-column mt-label-0',
              width: '100%',
              maxWidth: '280px',
              placeHolder: 'Phone Number',
              value: mobileValue ?? '',
              validators: [
                {
                  name: 'required',
                  validator: Validators.required,
                  message: 'required!'
                }
              ]
            }
          ]
        }
      ];
      return;
    }

    if (this.step === 'verify-otp') {
      this.formElements = [
        {
          cssClass: 'd-flex-column',
          fields: [
            {
              key: 'mobile',
              controlType: 'input',
              type: 'tel',
              gridCssClass: 'd-flex-column mt-label-0',
              width: '100%',
              maxWidth: '280px',
              placeHolder: 'Phone Number',
              value: mobileValue ?? '',
              disabled: true,
              hasDisabledInput: true,
              onClick: () => this.backToRequestOtp(),
              validators: [
                {
                  name: 'required',
                  validator: Validators.required,
                  message: 'required!'
                }
              ]
            },
            {
              key: 'code',
              controlType: 'input',
              gridCssClass: 'd-flex-column mt-label-0',
              width: '100%',
              maxWidth: '280px',
              placeHolder: 'OTP Code',
              validators: [
                {
                  name: 'required',
                  validator: Validators.required,
                  message: 'required!'
                }
              ]
            }
          ]
        }
      ];
      return;
    }

    this.formElements = [
      {
        cssClass: 'd-flex-column',
        fields: [
          {
            key: 'newPassword',
            placeHolder: 'New Password',
            gridCssClass: 'd-flex-column mt-label-0',
            width: '100%',
            maxWidth: '280px',
            controlType: 'input',
            type: 'password',
            isPassword: true,
            validators: [
              {
                name: 'required',
                validator: Validators.required,
                message: 'required!'
              },
              {
                name: 'pattern',
                validator: Validators.pattern(ForgotPassword.PASSWORD_COMPLEXITY_REGEX),
                message: 'Password must include uppercase, lowercase, number and special character.'
              }
            ]
          },
          {
            key: 'confirmPassword',
            placeHolder: 'Confirm Password',
            gridCssClass: 'd-flex-column mt-label-0',
            width: '100%',
            maxWidth: '280px',
            controlType: 'input',
            type: 'password',
            isPassword: true,
            validators: [
              {
                name: 'required',
                validator: Validators.required,
                message: 'required!'
              },
              {
                name: 'mismatch',
                validator: () => null,
                message: 'Confirm password does not match.'
              }
            ]
          }
        ]
      }
    ];
  }

  getForm(form: FormGroup): void {
    this.formGroup = form;

    if (this.step === 'reset-password') {
      this.resetFormSubscription?.unsubscribe();
      this.updateResetButtonState();
      this.resetFormSubscription = this.formGroup.valueChanges
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => this.updateResetButtonState());
    }
  }

  setFooterActions() {
    if (this.step === 'request-otp') {
      this.footerActions = [
        {
          isGridButton: false,
          label: 'SEND OTP CODE',
          displayClass: 'w-100',
          cssClass: `${ActionButtonStyle.header.cssClass.Add} w-100`,
          key: 'RequestResetOtp',
          onClick: () => this.requestResetOtp(),
        },
        {
          isGridButton: false,
          label: 'BACK TO LOGIN',
          displayClass: 'w-100',
          cssClass: `${ActionButtonStyle.header.cssClass.PurpleAdd} w-100`,
          key: 'BackToLogin',
          onClick: () => this.router.navigate(['/login']),
        }
      ];
      return;
    }

    if (this.step === 'verify-otp') {
      this.footerActions = [
        {
          isGridButton: false,
          label: 'VERIFY OTP CODE',
          displayClass: 'w-100',
          cssClass: `${ActionButtonStyle.header.cssClass.Add} w-100`,
          key: 'VerifyResetOtp',
          onClick: () => this.verifyResetOtp(),
        },
        {
          isGridButton: false,
          label: 'BACK TO LOGIN',
          displayClass: 'w-100',
          cssClass: `${ActionButtonStyle.header.cssClass.PurpleAdd} w-100`,
          key: 'BackToLogin',
          onClick: () => this.router.navigate(['/login']),
        }
      ];
      return;
    }

    this.footerActions = [
      {
        isGridButton: false,
        label: 'RESET PASSWORD',
        displayClass: 'w-100',
        cssClass: `${ActionButtonStyle.header.cssClass.Add} w-100`,
        key: 'ResetPassword',
        isDisabled$: this.resetPasswordDisabled$,
        onClick: () => this.resetPassword(),
      },
      {
        isGridButton: false,
        label: 'BACK TO LOGIN',
        displayClass: 'w-100',
        cssClass: `${ActionButtonStyle.header.cssClass.PurpleAdd} w-100`,
        key: 'BackToLogin',
        onClick: () => this.router.navigate(['/login']),
      }
    ];
  }

  requestResetOtp(): void {
    if (this.formGroup.controls['mobile'].invalid) {
      this.formGroup.controls['mobile']?.markAsTouched();
      return;
    }

    const mobileValue = this.formGroup.controls['mobile'].value;
    this.loading.set(true);
    this.authService.requestResetPasswordOtp({ mobile: mobileValue }).pipe(
      finalize(() => this.loading.set(false)),
      takeUntil(this.destroy$)
    ).subscribe({
      next: () => {
        this.step = 'verify-otp';
        this.makeFormElements(mobileValue);
        this.setFooterActions();
        this.snackBar.open('Reset OTP code sent.', 'success');
      },
      error: (error) => {
        this.snackBar.open(this.extractApiErrorMessage(error, 'Failed to send reset OTP code.'), 'error');
      }
    });
  }

  verifyResetOtp(): void {
    if (this.formGroup.controls['code'].invalid) {
      this.formGroup.controls['code']?.markAsTouched();
      return;
    }

    const requestBody = {
      mobile: this.formGroup.getRawValue().mobile,
      code: this.formGroup.controls['code'].value
    };

    this.loading.set(true);
    this.authService.verifyResetPasswordOtp(requestBody).pipe(
      finalize(() => this.loading.set(false)),
      takeUntil(this.destroy$)
    ).subscribe({
      next: response => {
        const token = this.extractResetToken(response);
        if (!token) {
          this.snackBar.open('Reset token not returned by server.', 'error');
          return;
        }
        this.resetToken = token;
        this.step = 'reset-password';
        this.makeFormElements();
        this.setFooterActions();
      },
      error: (error) => {
        this.snackBar.open(this.extractApiErrorMessage(error, 'OTP code is invalid.'), 'error');
      }
    });
  }

  resetPassword(): void {
    if (this.formGroup.controls['newPassword'].invalid) {
      this.formGroup.controls['newPassword']?.markAsTouched();
    }
    if (this.formGroup.controls['confirmPassword'].invalid) {
      this.formGroup.controls['confirmPassword']?.markAsTouched();
    }
    if (this.formGroup.invalid) {
      return;
    }

    const newPassword = this.formGroup.controls['newPassword'].value;
    const confirmPassword = this.formGroup.controls['confirmPassword'].value;
    if (newPassword !== confirmPassword) {
      this.snackBar.open('New password and confirm password do not match.', 'error');
      return;
    }

    this.loading.set(true);
    this.authService.resetPassword({
      resetToken: this.resetToken,
      newPassword,
      confirmPassword
    }).pipe(
      finalize(() => this.loading.set(false)),
      takeUntil(this.destroy$)
    ).subscribe({
      next: () => {
        this.snackBar.open('Password changed successfully.', 'success');
        this.router.navigate(['/login']).then();
      },
      error: (error) => {
        this.snackBar.open(this.extractApiErrorMessage(error, 'Failed to reset password.'), 'error');
      }
    });
  }

  backToRequestOtp(): void {
    const mobileValue = this.formGroup?.getRawValue()?.mobile ?? '';
    this.step = 'request-otp';
    this.resetToken = '';
    this.makeFormElements(mobileValue);
    this.setFooterActions();
  }

  onEnter(event: Event): void {
    event.preventDefault();
    if (this.step === 'request-otp') {
      this.requestResetOtp();
      return;
    }
    if (this.step === 'verify-otp') {
      this.verifyResetOtp();
      return;
    }
    this.resetPassword();
  }

  private extractResetToken(response: any): string {
    if (!response) {
      return '';
    }
    return response.resetToken
      || response.reset_token
      || response.refreshToken
      || response.refresh_token
      || response.token
      || '';
  }

  private extractApiErrorMessage(error: any, fallback: string): string {
    const validationErrors = error?.error?.errors;
    if (validationErrors && typeof validationErrors === 'object') {
      const firstKey = Object.keys(validationErrors)[0];
      const firstError = firstKey ? validationErrors[firstKey]?.[0] : null;
      if (firstError) {
        return firstError;
      }
    }

    return error?.error?.Msg
      || error?.error?.msg
      || error?.error?.message
      || error?.message
      || fallback;
  }

  private updateResetButtonState(): void {
    if (!this.formGroup) {
      this.resetPasswordDisabled$.next(true);
      return;
    }

    const newPasswordControl = this.formGroup.controls['newPassword'];
    const confirmPasswordControl = this.formGroup.controls['confirmPassword'];
    const newPassword = newPasswordControl?.value;
    const confirmPassword = confirmPasswordControl?.value;
    const isMismatch = !!confirmPassword && newPassword !== confirmPassword;

    const currentErrors = confirmPasswordControl?.errors || {};
    if (isMismatch) {
      confirmPasswordControl?.setErrors({ ...currentErrors, mismatch: true });
    } else if (currentErrors['mismatch']) {
      const { mismatch, ...rest } = currentErrors;
      confirmPasswordControl?.setErrors(Object.keys(rest).length ? rest : null);
    }

    const isDisabled = this.formGroup.invalid || isMismatch;
    this.resetPasswordDisabled$.next(isDisabled);
  }

  ngOnDestroy() {
    this.resetFormSubscription?.unsubscribe();
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }
}
