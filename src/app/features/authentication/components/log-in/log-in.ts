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
            key: 'username',
            controlType: 'input',
            gridCssClass: 'd-flex-column mt-label-0',
            width: '100%',
            maxWidth: '280px',
            placeHolder: 'Username',
            validators: [
              {
                name: "required",
                validator: Validators.required,
                message: "required!"
              }
            ]
          },
            {
              key: 'password',
              placeHolder: 'Password',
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
                  message: "required!"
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
        label: 'LOGIN',
        displayClass:  'w-100',
        cssClass: `${ActionButtonStyle.header.cssClass.Add} w-100`,
        key: 'SubmitUser',
        //isDisabled$: this.disableSubmitButton$,
        onClick: () => this.submit(),
      },
      {
        isGridButton: false,
        label: 'LOGIN WITH PHONE NUMBER',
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
    if(this.formGroup.controls['username'].invalid) {
      this.formGroup.controls['username']?.markAsTouched();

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
          this.router.navigate(['/study']).then()
        },
        error: error => {
          console.log(error);
        }
    })
  }

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

}
