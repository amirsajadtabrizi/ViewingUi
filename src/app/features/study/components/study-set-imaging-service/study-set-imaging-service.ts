import {Component, Inject} from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {BehaviorSubject, Observable, Subject} from 'rxjs';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

import {ActionButtonComponent} from "@shared/action-button/components";
import {FormComponent} from "@shared/form/components";
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {FormSet} from '@shared/form';
import {AuthService} from '@core/services';
import {Result} from '@shared/enums';
import {StudyHttp} from '@study/services';
import {RouteTags} from '@core/enums';
import {ISetImagingServiceToStudy} from '@study/models';
import {DraggableDirective} from '@shared/directives';

@Component({
  selector: 'app-study-set-imaging-service',
  imports: [
    ActionButtonComponent,
    FormComponent,
    DraggableDirective
  ],
  providers: [StudyHttp],
  templateUrl: './study-set-imaging-service.html',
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
export class StudySetImagingService {
  title = 'Add Imaging Service';
  icon = '#add-circle'
  currentUserRole!: number;
  footerActions!: IActionButton[];
  imagingServiceFormElements!: FormSet[];
  formGroup!: FormGroup;
  destroy$: Subject<boolean> = new Subject<boolean>();
  private _disableSubmitButton$ = new BehaviorSubject<boolean>(false);
  disableSubmitButton$: Observable<boolean> = this._disableSubmitButton$.asObservable();


  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
              public dialogRef: MatDialogRef<StudySetImagingService>,
              private authService: AuthService,
              private studyHttp: StudyHttp) {}

  ngOnInit(): void {
    this.currentUserRole = Number(this.authService.getUserRole());
    this.makeUserFormElement();
    this.setFooterActions();
  }

  private makeUserFormElement() {
    this.imagingServiceFormElements = [
      {
        cssClass: 'd-flex-column',
        fields: [
          {
            key: 'imagingServiceId',
            label: 'Imaging Service',
            controlType: 'autocomplete',
            gridCssClass: 'd-flex-row label-30',
            width: '100%',
            placeHolder: 'please select imagingService ...',
            dropDownDescriptionField: 'name',
            dropDownValueField: 'id',
            serviceName: `${RouteTags.ImagingService}GetPagedList?`,
            queryParams: 'page=1&pageSize=10&serviceName=',
            validators: [
              {
                name: "required",
                validator: Validators.required,
                message: "ImagingService is required!"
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
        key: 'SubmitImagingServiceCategory',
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

    const reqBody: ISetImagingServiceToStudy = {
      imagingServiceId: this.formGroup.value.imagingServiceId.id,
      studyGuid: this.data,
    };

    this._disableSubmitButton$.next(true);
    this.studyHttp.setImagingServiceToStudy(reqBody).subscribe({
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
