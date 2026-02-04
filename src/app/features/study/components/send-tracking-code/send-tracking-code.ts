import {Component, Inject} from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {BehaviorSubject, Observable, Subject} from 'rxjs';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

import {AuthService} from '@core/services';
import {ActionButtonComponent} from "@shared/action-button/components";
import {DraggableDirective} from "@shared/directives";
import {FormComponent} from "@shared/form/components";
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {FormSet} from '@shared/form';
import {Result} from '@shared/enums';

import {StudyHttp} from '@study/services';
import {ISendTracingCodeSms} from '@study/models';

@Component({
  selector: 'app-send-tracking-code',
  imports: [
    ActionButtonComponent,
    DraggableDirective,
    FormComponent
  ],
  providers: [StudyHttp],
  templateUrl: './send-tracking-code.html',
  styles: `
    .example-card {
      height: 100%;
      width: 100%;
      display: flex;
      flex-direction: column;
    }
    .modal-body {
      flex: 1 1 auto;
      overflow: auto;
    }
  `
})
export class SendTrackingCode {

  title = 'Send TrackingCode SMS';
  icon = '#message'
  currentUserRole!: number;
  footerActions!: IActionButton[];
  formElements!: FormSet[];
  formGroup!: FormGroup;
  destroy$: Subject<boolean> = new Subject<boolean>();
  private _disableSubmitButton$ = new BehaviorSubject<boolean>(false);
  disableSubmitButton$: Observable<boolean> = this._disableSubmitButton$.asObservable();
  patternMobileNumber = '^0\\d{10}$';


  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
              public dialogRef: MatDialogRef<SendTrackingCode>,
              private authService: AuthService,
              private studyHttp: StudyHttp) {}

  ngOnInit(): void {
    this.currentUserRole = Number(this.authService.getUserRole());
    this.makeUserFormElement();
    this.setFooterActions();
  }

  private makeUserFormElement() {
    this.formElements = [
      {
        cssClass: 'd-flex-column',
        fields: [
          {
            key: 'phoneNumber',
            label: 'PhoneNumber',
            controlType: 'input',
            noSpace: true,
            gridCssClass: 'd-flex-row label-30',
            width: '100%',
            placeHolder: 'please enter phone number ...',
            validators: [
              {
                name: "required",
                validator: Validators.required,
                message: "PhoneNumber is required!"
              },
              {
                name: 'pattern',
                validator: Validators.pattern(this.patternMobileNumber),
                message: "The phone number is invalid!"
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
        label: 'Submit',
        cssClass: ActionButtonStyle.header.cssClass.Add,
        key: 'SendTrackingCodeSMS',
        isDisabled$: this.disableSubmitButton$,
        onClick: () => this.submit(),
      },
      {
        isGridButton: false,
        label: 'Cancel',
        cssClass: ActionButtonStyle.header.cssClass.Cancel,
        key: 'CancelImagingServiceCategory',
        onClick: () => this.closeDialog()
      }
    ]
  }

  private submit() {
    this.formGroup.markAllAsTouched();

    if (this.formGroup.invalid) {
      return;
    }

    const reqBody: ISendTracingCodeSms = {
      phoneNumber: this.formGroup.value.phoneNumber,
      studyGuid: this.data,
    };

    this._disableSubmitButton$.next(true);
    this.studyHttp.sendTracingCodeSms(reqBody).subscribe({
      next: (data: any) => {
        this._disableSubmitButton$.next(false);
        this.closeDialog(Result.Ok);
      }, error: (err: any) => {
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
