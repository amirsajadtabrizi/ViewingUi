import {Component, Inject} from '@angular/core';
import {BehaviorSubject, catchError, forkJoin, lastValueFrom, Observable, of, Subject, take, takeUntil} from 'rxjs';
import {FormGroup, Validators} from '@angular/forms';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

import {ActionButtonComponent} from '@shared/action-button/components';
import {FormComponent} from '@shared/form/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {FormSet} from '@shared/form';
import {AuthService} from '@core/services';
import {SnackBarAdapterService} from '@shared/services';
import {Result} from '@shared/enums';

import {ImagingService} from '@imagingService/services';
import {DraggableDirective} from '@shared/directives';

@Component({
  selector: 'app-imaging-service-modal',
  imports: [
    ActionButtonComponent,
    FormComponent,
    DraggableDirective
  ],
  providers: [ImagingService],
  templateUrl: './imaging-service-modal.html',
  styleUrl: './imaging-service-modal.scss'
})
export class ImagingServiceModal {
  title = '';
  icon!: string;
  currentUserRole!: number;
  footerActions!: IActionButton[];
  imagingServiceFormElements!: FormSet[];
  formGroup!: FormGroup;
  destroy$: Subject<boolean> = new Subject<boolean>();
  private _disableSubmitButton$ = new BehaviorSubject<boolean>(false);
  disableSubmitButton$: Observable<boolean> = this._disableSubmitButton$.asObservable();
  enumMap: any = {};
  private _serviceCategories$: BehaviorSubject<any> = new BehaviorSubject([]);
  serviceCategories$: Observable<any[]> = this._serviceCategories$.asObservable();

  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
              public dialogRef: MatDialogRef<ImagingServiceModal>,
              private authService: AuthService,
              private snackbar: SnackBarAdapterService,
              private imagingService: ImagingService) {}

  get serviceCategories() {
    return this._serviceCategories$.value;
  }

  ngOnInit(): void {
    this.currentUserRole = Number(this.authService.getUserRole());
    if (this.data != undefined && this.data.imagingService != undefined) {
      this.title = 'Edit Imaging Service';
      this.icon = '#edit'
    } else {
      this.title = 'Add Imaging Service';
      this.icon = '#add-circle'
    }

    this.makeUserFormElement();
    this.setFooterActions();
  }

  private async makeUserFormElement() {
    this.imagingServiceFormElements = [
      {
        cssClass: 'd-flex-column',
        fields:
          [
            {
              key: 'name',
              label: 'Name',
              controlType: 'input',
              value: this.data.imagingService ? this.data.imagingService.name : null,
              gridCssClass: 'd-flex-row label-30',
              width: '100%',
              placeHolder: 'please enter first name ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "Name is required!"
                }
              ]
            },
            {
              key: 'serviceCategoryId',
              label: 'Service Category',
              gridCssClass: 'd-flex-row label-30',
              width: '100%',
              controlType: 'select',
              dropDownDescriptionField: 'value',
              dropDownValueField: 'id',
              disabled: !(this.serviceCategories && this.serviceCategories.length),
              list$: this.serviceCategories$,
              value: this.data.imagingService ? this.data.imagingService.imagingServiceCategoryId : null,
              placeHolder: 'please select serviceCategory ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "ServiceCategory is required!"
                }
              ]
            },
            {
              key: 'serviceCode',
              label: 'Service Code',
              controlType: 'input',
              gridCssClass: 'd-flex-row label-30',
              value: this.data.imagingService ? this.data.imagingService.serviceCode : null,
              width: '100%',
              placeHolder: 'please enter serviceCode ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "ServiceCode is required!"
                }
              ]
            },
            {
              key: 'nationalServiceCode',
              label: 'National ServiceCode',
              controlType: 'input',
              type: 'number',
              gridCssClass: 'd-flex-row label-30',
              value: this.data.imagingService ? this.data.imagingService.nationalCode : null,
              width: '100%',
              placeHolder: 'please enter national service code ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "National ServiceCode is required!"
                }
              ]
            },
            {
              key: 'relativeValue',
              label: 'Relative Value',
              gridCssClass: 'd-flex-row label-30',
              controlType: 'input',
              value: this.data.imagingService ? this.data.imagingService.relativeValue : null,
              width: '100%',
              placeHolder: 'please enter relative value ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "Relative Value is required!"
                }
              ]
            },
            {
              key: 'privateTariff',
              label: 'Private Tariff',
              controlType: 'input',
              type: 'number',
              gridCssClass: 'd-flex-row label-30',
              value: this.data.imagingService ? this.data.imagingService.privateTariff : null,
              width: '100%',
              placeHolder: 'please enter private tariff ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "PrivateTariff is required!"
                }
              ]
            },
            {
              key: 'semiPrivateTariff',
              label: 'SemiPrivateTariff',
              controlType: 'input',
              type: 'number',
              gridCssClass: 'd-flex-row label-30',
              value: this.data.imagingService ? this.data.imagingService.semiPrivateTariff : null,
              width: '100%',
              placeHolder: 'please enter semiPrivateTariff ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "SemiPrivateTariff is required!"
                }
              ]
            },
            {
              key: 'governmentTariff',
              label: 'GovernmentTariff',
              controlType: 'input',
              type: 'number',
              gridCssClass: 'd-flex-row label-30',
              value: this.data.imagingService ? this.data.imagingService.governmentTariff : null,
              width: '100%',
              placeHolder: 'please enter governmentTariff ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "GovernmentTariff is required!"
                }
              ]
            },
            {
              key: 'technical',
              label: 'Technical',
              controlType: 'input',
              value: this.data.imagingService ? this.data.imagingService.technical : null,
              gridCssClass: 'd-flex-row label-30',
              width: '100%',
              placeHolder: 'please enter technical ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "Technical is required!"
                }
              ]
            },
            {
              key: 'professional',
              label: 'Professional',
              controlType: 'input',
              value: this.data.imagingService ? this.data.imagingService.professional : null,
              gridCssClass: 'd-flex-row label-30',
              width: '100%',
              placeHolder: 'please enter professional ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "Professional is required!"
                }
              ]
            },
          ]
      }
    ];
    this.enumMap = await lastValueFrom(this.getEnumMap().pipe(take(1), takeUntil(this.destroy$)));
    if(this.enumMap && this.enumMap.serviceCategory &&
      this.enumMap.serviceCategory &&
      this.enumMap.serviceCategory.length > 0 && this.formGroup) {
      this.formGroup.get('serviceCategoryId')?.enable();
      this._serviceCategories$.next(this.enumMap.serviceCategory);
      if(this.data.imagingService.imagingServiceCategoryId && this.serviceCategories.length) {
        this.formGroup.get('serviceCategoryId')?.setValue(this.data.imagingService.imagingServiceCategoryId)
      }
    }
  }

  getEnumMap(){
    const serviceCategory = this.imagingService.getServiceCategory().pipe(
      catchError(error => of(null))
    );
    return forkJoin<{ serviceCategory: any}>({serviceCategory: serviceCategory});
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
        key: 'SubmitImagingService',
        isDisabled$: this.disableSubmitButton$,
        onClick: () => this.submit(),
      },
      {
        isGridButton: false,
        label: 'Cancel',
        cssClass: ActionButtonStyle.header.cssClass.Cancel,
        key: 'CancelImagingService',
        onClick: () => this.closeDialog()
      }
    ]
  }

  private submit() {
    this.formGroup.markAllAsTouched();
    for(let i in this.formGroup.value) {
      if(this.formGroup.get(i)?.value == null || this.formGroup.get(i)?.value == undefined) {
        this.formGroup.get(i)?.setValue('')
      }
    }

    if (this.formGroup.invalid) {
      return;
    }

    let request;
    if (!this.data.imagingService) {
      request = this.imagingService.createImagingService(this.formGroup.value)
    } else {
      request = this.imagingService.updateImagingService({...this.data.imagingService, ...this.formGroup.value})
    }
    this._disableSubmitButton$.next(true);
    request.subscribe({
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
