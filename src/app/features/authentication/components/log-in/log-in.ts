import {Component, signal} from '@angular/core';
import {finalize, Subject, takeUntil} from 'rxjs';
import {FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';

import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {ActionButtonComponent} from '@shared/action-button/components';
import {FormSet} from '@shared/form';
import {FormComponent} from '@shared/form/components';
import {AuthService} from '@core/services';
import {SpinnerOverlayComponent} from '@shared/components';

@Component({
  selector: 'app-log-in',
  imports: [
    ActionButtonComponent,
    FormComponent,
    SpinnerOverlayComponent,
  ],
  templateUrl: './log-in.html',
  styleUrl: './log-in.scss'
})
export class LogIn {

  footerActions!: IActionButton[];
  loginFormElements!: FormSet[];
  formGroup!: FormGroup;
  destroy$: Subject<boolean> = new Subject<boolean>();
  loading = signal<boolean>(false);

  constructor(private authService: AuthService,
              private router: Router) { }

  ngOnInit() {
    this.authService.clearTokens();
    this.makeLoginFormElement();
    this.setFooterActions();
  }

  makeLoginFormElement() {
    this.loginFormElements = [
      {
        cssClass: 'd-flex-column',
        fields:
          [{
            key: 'mobileNumber',
            controlType: 'input',
            gridCssClass: 'd-flex-column mt-label-0',
            width: '100%',
            maxWidth: '280px',
            placeHolder: 'شماره موبایل',
            validators: [
              {
                name: "required",
                validator: Validators.required,
                message: "الزامی است!"
              }
            ]
          },
            {
              key: 'password',
              placeHolder: 'رمز عبور',
              gridCssClass: 'd-flex-column mt-label-0',
              width: '100%',
              maxWidth: '280px',
              controlType: 'input',
              type: 'password',
              isPassword: true,
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "الزامی است!"
                }
              ]
            },
          ]
      }
    ];
  }

  getForm(form: FormGroup): void {
    this.formGroup = form;
  }

  setFooterActions() {
    this.footerActions = [
      {
        isGridButton: false,
        label: 'ورود',
        displayClass:  'w-100',
        cssClass: `${ActionButtonStyle.header.cssClass.Add} w-100`,
        key: 'SubmitUser',
        //isDisabled$: this.disableSubmitButton$,
        onClick: () => this.submit(),
      },
      {
        isGridButton: false,
        label: 'ورود با کد یکبار مصرف',
        displayClass: 'w-100',
        cssClass: `${ActionButtonStyle.header.cssClass.PurpleAdd} w-100`,
        key: 'PhoneOtpLogin',
        onClick: () => this.router.navigate(['/login-phone']),
      },
    ]
  }

  goForgotPassword(): void {
    this.router.navigate(['/forgot-password']).then();
  }

  private submit(): void {
    if(this.formGroup.controls['mobileNumber'].invalid) {
      this.formGroup.controls['mobileNumber']?.markAsTouched();

    }
    if(this.formGroup.controls['password'].invalid) {
      this.formGroup.controls['password']?.markAsTouched();
    }
    if(this.formGroup && this.formGroup.invalid) {
      return;
    }
    this.loading.set(true);
    this.authService.login(this.formGroup.value).pipe(
      finalize(() => this.loading.set(false)),
      takeUntil(this.destroy$))
      .subscribe({
        next: value => {
          this.navigateAfterLogin();
        },
        error: error => {
          console.log(error);
        }
    })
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
