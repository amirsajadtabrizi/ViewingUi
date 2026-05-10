import {Component, signal} from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {finalize, Subject, takeUntil} from 'rxjs';

import {AuthService} from '@core/services';
import {ActionButtonComponent} from "@shared/action-button/components";
import {FormComponent} from "@shared/form/components";
import {SpinnerOverlayComponent} from "@shared/components";
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {FormSet} from '@shared/form';
import {SnackBarAdapterService} from '@shared/services';

@Component({
  selector: 'app-tracking-code',
    imports: [
        ActionButtonComponent,
        FormComponent,
        SpinnerOverlayComponent
    ],
  templateUrl: './tracking-code.html',
  styleUrl: './tracking-code.scss'
})
export class TrackingCode {
  footerActions!: IActionButton[];
  loginFormElements!: FormSet[];
  formGroup!: FormGroup;
  destroy$: Subject<boolean> = new Subject<boolean>();
  loading = signal<boolean>(false);

  constructor(private authService: AuthService,
              private router: Router,
              private snackBar: SnackBarAdapterService) { }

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
            label: 'کدرهگیری',
            key: 'trackingCode',
            controlType: 'input',
            gridCssClass: 'd-flex-column mt-label-0',
            width: '100%',
            maxWidth: '280px',
            placeHolder: 'لطفا کدرهگیری خود را وارد کنید ...',
            validators: [
              {
                name: "required",
                validator: Validators.required,
                message: "کدرهگیری الزامی است."
              }
            ]
          }]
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
        label: 'دریافت عکس',
        displayClass:  'w-100',
        cssClass: `${ActionButtonStyle.header.cssClass.Add} w-100`,
        icon: ActionButtonStyle.grid.icon.SecuritySafe,
        key: 'SubmitImage',
        //isDisabled$: this.disableSubmitButton$,
        onClick: () => this.submit(),
      }
    ]
  }

  private submit(): void {
    if(this.formGroup.controls['trackingCode'].invalid) {
      this.formGroup.controls['trackingCode']?.markAsTouched();
    }
    if(this.formGroup && this.formGroup.invalid) {
      return;
    }
    this.loading.set(true);
    this.authService.viewImageByTracingCode(this.formGroup.value.trackingCode).pipe(
      finalize(() => this.loading.set(false)),
      takeUntil(this.destroy$))
      .subscribe({
        next: value => {
          sessionStorage.setItem('tracking_code', this.formGroup.value.trackingCode);
          sessionStorage.setItem('tracking_result', JSON.stringify(value));
          this.router.navigate(['/tracking-result'], {state: {study: value}});
        },
        error: () => {
          this.snackBar.open('کد رهگیری معتبر نیست یا خطایی رخ داده است.', 'error');
        }
      })
  }

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }
}
