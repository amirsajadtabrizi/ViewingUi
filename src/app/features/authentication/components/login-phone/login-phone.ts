import { Component, signal } from '@angular/core';
import { FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BehaviorSubject, finalize, Subject, takeUntil } from 'rxjs';

import { AuthService } from '@core/services';
import { ActionButtonComponent } from '@shared/action-button/components';
import { ActionButtonStyle, IActionButton } from '@shared/action-button/models';
import { FormSet } from '@shared/form';
import { FormComponent } from '@shared/form/components';
import { SnackBarAdapterService } from '@shared/services';
import { SpinnerOverlayComponent } from '@shared/components';

@Component({
  selector: 'app-login-phone',
  imports: [
    ActionButtonComponent,
    FormComponent,
    SpinnerOverlayComponent,
  ],
  templateUrl: './login-phone.html',
  styleUrl: './login-phone.scss'
})
export class LoginPhone {
  footerActions!: IActionButton[];
  loginFormElements!: FormSet[];
  formGroup!: FormGroup;
  showOtpInput = false;
  private loginDisabled$ = new BehaviorSubject<boolean>(true);
  private destroy$ = new Subject<boolean>();
  loading = signal<boolean>(false);

  constructor(
    private authService: AuthService,
    private snackBar: SnackBarAdapterService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.clearTokens();
    this.makeLoginFormElement();
    this.setFooterActions();
  }

  makeLoginFormElement(phoneNumberValue?: string) {
    this.loginFormElements = [
      {
        cssClass: 'd-flex-column',
        fields: [
          {
            key: 'phoneNumber',
            controlType: 'input',
            type: 'tel',
            gridCssClass: 'd-flex-column mt-label-0',
            width: '100%',
            maxWidth: '280px',
            placeHolder: 'شماره موبایل',
            value: phoneNumberValue ?? '',
            disabled: this.showOtpInput,
            hasDisabledInput: this.showOtpInput,
            onClick: () => this.changePhoneNumber(),
            validators: [
              {
                name: 'required',
                validator: Validators.required,
                message: 'الزامی است!'
              }
            ]
          }
        ]
      }
    ];

    if (this.showOtpInput) {
      this.loginFormElements[0].fields.push({
        key: 'otpCode',
        controlType: 'input',
        gridCssClass: 'd-flex-column mt-label-0',
        width: '100%',
        maxWidth: '280px',
        placeHolder: 'کد یکبار مصرف',
        validators: [
          {
            name: 'required',
            validator: Validators.required,
            message: 'الزامی است!'
          }
        ]
      });
    }
  }

  getForm(form: FormGroup): void {
    this.formGroup = form;

    if (this.showOtpInput) {
      this.loginDisabled$.next(true);
      this.formGroup.controls['otpCode']?.valueChanges
        .pipe(takeUntil(this.destroy$))
        .subscribe(value => {
          this.loginDisabled$.next(!value || !value.toString().trim());
        });
    }
  }

  setFooterActions() {
    if (!this.showOtpInput) {
      this.footerActions = [
        {
          isGridButton: false,
          label: 'ارسال کد یکبار مصرف',
          displayClass: 'w-100',
          cssClass: `${ActionButtonStyle.header.cssClass.Add} w-100`,
          key: 'SendOtpCode',
          onClick: () => this.sendOtpCode(),
        },
        {
          isGridButton: false,
          label: 'بازگشت به ورود با رمز عبور',
          displayClass: 'w-100',
          cssClass: `${ActionButtonStyle.header.cssClass.PurpleAdd} w-100`,
          key: 'BackToUsernameLogin',
          onClick: () => this.router.navigate(['/login']),
        }
      ];
      return;
    }

    this.footerActions = [
      {
        isGridButton: false,
        label: 'ورود',
        displayClass: 'w-100',
        cssClass: `${ActionButtonStyle.header.cssClass.Add} w-100`,
        key: 'SubmitPhoneOtp',
        isDisabled$: this.loginDisabled$,
        onClick: () => this.submit(),
      },
      {
        isGridButton: false,
        label: 'بازگشت به ورود با رمز عبور',
        displayClass: 'w-100',
        cssClass: `${ActionButtonStyle.header.cssClass.PurpleAdd} w-100`,
        key: 'BackToUsernameLogin',
        onClick: () => this.router.navigate(['/login']),
      }
    ];
  }

  private sendOtpCode(): void {
    if (!this.formGroup) {
      return;
    }
    if (this.formGroup.controls['phoneNumber'].invalid) {
      this.formGroup.controls['phoneNumber']?.markAsTouched();
    }
    if (this.formGroup.controls['phoneNumber'].invalid) {
      return;
    }

    const phoneNumberValue = this.formGroup.controls['phoneNumber'].value;
    this.loading.set(true);
    this.authService.requestOtp({ mobile: phoneNumberValue }).pipe(
      finalize(() => this.loading.set(false)),
      takeUntil(this.destroy$)
    ).subscribe({
      next: () => {
        this.showOtpInput = true;
        this.makeLoginFormElement(phoneNumberValue);
        this.setFooterActions();
        this.snackBar.open('کد یکبار مصرف ارسال شد.', 'success');
      },
      error: (error) => {
        this.snackBar.open(this.extractApiErrorMessage(error, 'ارسال کد یکبار مصرف ناموفق بود.'), 'error');
      }
    });
  }

  private changePhoneNumber(): void {
    const phoneNumberValue = this.formGroup?.getRawValue()?.phoneNumber ?? '';
    this.showOtpInput = false;
    this.loginDisabled$.next(true);
    this.makeLoginFormElement(phoneNumberValue);
    this.setFooterActions();
  }

  private submit(): void {
    if (this.formGroup.controls['otpCode'].invalid) {
      this.formGroup.controls['otpCode']?.markAsTouched();
      return;
    }

    const requestBody = {
      mobile: this.formGroup.getRawValue().phoneNumber,
      code: this.formGroup.controls['otpCode'].value
    };

    this.loading.set(true);
    this.authService.verifyOtp(requestBody).pipe(
      finalize(() => this.loading.set(false)),
      takeUntil(this.destroy$)
    ).subscribe({
      next: () => {
        this.navigateAfterLogin();
      },
      error: (error) => {
        this.snackBar.open(this.extractApiErrorMessage(error, 'کد یکبار مصرف نامعتبر است.'), 'error');
      }
    });
  }

  onEnter(event: Event): void {
    event.preventDefault();
    if (this.showOtpInput) {
      this.submit();
      return;
    }
    this.sendOtpCode();
  }

  private extractApiErrorMessage(error: any, fallback: string): string {
    return error?.error?.Msg
      || error?.error?.msg
      || error?.error?.message
      || error?.message
      || fallback;
  }


  private navigateAfterLogin() {
    const userRole = this.authService.getUserRole();
    const targetRoute = userRole === 'User' ? '/profile' : '/study';
    this.router.navigate([targetRoute]).then();
  }
  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }
}

