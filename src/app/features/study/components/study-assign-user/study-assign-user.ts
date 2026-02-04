import {Component, Inject} from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {BehaviorSubject, Observable, Subject} from 'rxjs';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

import {ActionButtonComponent} from '@shared/action-button/components';
import {FormComponent} from '@shared/form/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {FormSet} from '@shared/form';
import {AuthService} from '@core/services';
import {StudyHttp} from '@study/services';
import {Result} from '@shared/enums';
import {RouteTags} from '@core/enums';
import {RoleEnum} from '@study/enums';
import {IAssignUserToStudy} from '@study/models';
import {DraggableDirective} from '@shared/directives';

@Component({
  selector: 'app-study-assign-user',
  imports: [
    ActionButtonComponent,
    FormComponent,
    DraggableDirective
  ],
  providers: [StudyHttp],
  templateUrl: './study-assign-user.html',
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
    .icon {
      width: 22px;
      height: 22px;
      margin-right: 10px;
      stroke-width: 1.2;
    }
    .stroke {
      stroke: var(--text);
    }
    .fill {
      fill: var(--pics);
    }
  `
})
export class StudyAssignUser {
  title!: string;
  icon!: string;
  classIcon!: string;
  currentUserRole!: number;
  footerActions!: IActionButton[];
  imagingServiceFormElements!: FormSet[];
  formGroup!: FormGroup;
  destroy$: Subject<boolean> = new Subject<boolean>();
  private _disableSubmitButton$ = new BehaviorSubject<boolean>(false);
  disableSubmitButton$: Observable<boolean> = this._disableSubmitButton$.asObservable();


  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
              public dialogRef: MatDialogRef<StudyAssignUser>,
              private authService: AuthService,
              private studyHttp: StudyHttp) {}

  ngOnInit(): void {
    this.currentUserRole = Number(this.authService.getUserRole());
    this.makeUserFormElement();
    this.setFooterActions();
    this.icon = this.data.roleId == RoleEnum.Typist ? ActionButtonStyle.grid.icon.UserEdit : ActionButtonStyle.grid.icon.UserDoctor;
    this.title = this.data.roleId == RoleEnum.Typist ? 'Assign Typist' : 'Assign Radiologist';
    this.classIcon = this.data.roleId == RoleEnum.Typist ? 'stroke' : 'fill';
  }

  private makeUserFormElement() {
    this.imagingServiceFormElements = [
      {
        cssClass: 'd-flex-column',
        fields: [
          {
            key: 'user',
            label: this.data.roleId == RoleEnum.Typist ? 'Typist User' : 'Radiologist User',
            controlType: 'autocomplete',
            gridCssClass: 'd-flex-row label-30',
            width: '100%',
            placeHolder: 'please select user ...',
            dropDownDescriptionField: 'displayName',
            dropDownValueField: 'id',
            serviceName: `${RouteTags.User}GetPagedList?`,
            queryParams: `page=1&pageSize=10&roleId=${this.data.roleId}&lastName=`,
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
        key: 'SubmitAssignUser',
        isDisabled$: this.disableSubmitButton$,
        onClick: () => this.submit(),
      },
      {
        isGridButton: false,
        label: 'Cancel',
        cssClass: ActionButtonStyle.header.cssClass.Cancel,
        key: 'CancelAssignUser',
        onClick: () => this.closeDialog()
      }
    ]
  }

  private submit() {
    this.formGroup.markAllAsTouched();

    if (this.formGroup.invalid) {
      return;
    }

    const reqBody: IAssignUserToStudy = {
      userId: this.formGroup.value.user.id,
      studyGuids: this.data.studyGuids,
    }

    const requestTypist = this.studyHttp.assignTypistToStudy(reqBody);
    const requestRadiologist = this.studyHttp.assignRadiologistToStudy(reqBody);

    const req = this.data.roleId == RoleEnum.Typist ? requestTypist : requestRadiologist;

    this._disableSubmitButton$.next(true);
    req.subscribe({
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
