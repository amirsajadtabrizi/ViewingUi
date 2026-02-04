import {Component, Inject} from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {BehaviorSubject, Observable, Subject} from 'rxjs';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

import {ActionButtonComponent} from '@shared/action-button/components';
import {DraggableDirective} from '@shared/directives';
import {FormComponent} from '@shared/form/components';
import {ActionButtonStyle, IActionButton} from '@shared/action-button/models';
import {FormSet} from '@shared/form';
import {SnackBarAdapterService} from '@shared/services';
import {Result} from '@shared/enums';

import {AuthService} from '@core/services';
import {ReportingServerHttp} from '@reportingServer/services';
import {RouteTags} from '@core/enums';
import {DateTime, EnumTools} from '@shared/utilities';
import {TariffBasisEnum} from '@reportingServer/models';

@Component({
  selector: 'app-reporting-server-modal',
  imports: [
    ActionButtonComponent,
    DraggableDirective,
    FormComponent
  ],
  providers: [ReportingServerHttp],
  templateUrl: './reporting-server-modal.html',
  styleUrl: './reporting-server-modal.scss'
})
export class ReportingServerModal {
  title = '';
  icon!: string;
  currentUserRole!: number;
  footerActions!: IActionButton[];
  reportingServerFormElements!: FormSet[];
  formGroup!: FormGroup;
  destroy$: Subject<boolean> = new Subject<boolean>();
  private _disableSubmitButton$ = new BehaviorSubject<boolean>(false);
  disableSubmitButton$: Observable<boolean> = this._disableSubmitButton$.asObservable();

  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
              public dialogRef: MatDialogRef<ReportingServerModal>,
              private authService: AuthService,
              private snackbar: SnackBarAdapterService,
              private httpService: ReportingServerHttp) {}

  ngOnInit(): void {
    this.currentUserRole = Number(this.authService.getUserRole());
    if (this.data != undefined && this.data.server != undefined) {
      this.title = 'Edit Reporting Server';
      this.icon = '#edit'
    } else {
      this.title = 'Add Reporting Server';
      this.icon = '#add-circle'
    }

    this.makeFormElement();
    this.setFooterActions();
  }

  private async makeFormElement() {
    this.reportingServerFormElements = [
      {
        cssClass: 'd-flex-column',
        fields:
          [
            {
              key: 'serverPartitionGuid',
              label: 'Server Partition',
              gridCssClass: 'd-flex-row label-30',
              width: '100%',
              controlType: 'autocomplete',
              value: this.data.server ? {id: this.data.server.serverPartionGuid, value: this.data.server.name} : null,
              placeHolder: 'please select server partition ...',
              dropDownValueField: 'id',
              dropDownDescriptionField: 'value',
              serviceName: `${RouteTags.ServerPartion}GetPagedKeyValueList?`,
              queryParams: 'page=1&pageSize=10&serverName=',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "server partition is required!"
                }
              ]
            },
            {
              key: 'startDate',
              label: 'Start Date',
              controlType: 'date',
              gridCssClass: 'd-flex-row label-30',
              value: this.data.server ? DateTime.dateWithoutTime(this.data.server.startDate) : null,
              width: '100%',
              placeHolder: 'please select start date ...',
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "start date is required!"
                }
              ]
              //dateStartView: 'multi-year',
              //dateSidebar: 'hide'
            },
            {
              key: 'tariffBasis',
              label: 'Tariff Basis',
              gridCssClass: 'd-flex-row label-30',
              width: '100%',
              controlType: 'select',
              value: this.data.server ? this.data.server.tariffBasis : null,
              placeHolder: 'please select tariff basis ...',
              dropDownValueField: 'value',
              dropDownDescriptionField: 'label',
              list: EnumTools.convertEnumToArray(TariffBasisEnum, '', '', false)
                .map(m => {
                  return {value: m.id, label: m.name};
                }),
              validators: [
                {
                  name: "required",
                  validator: Validators.required,
                  message: "tariff basis is required!"
                }
              ]
            }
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
        key: 'SubmitReportingServer',
        isDisabled$: this.disableSubmitButton$,
        onClick: () => this.submit(),
      },
      {
        isGridButton: false,
        label: 'Cancel',
        cssClass: ActionButtonStyle.header.cssClass.Cancel,
        key: 'CancelReportingServer',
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

    this.formGroup.value.serverPartitionGuid = this.formGroup.value.serverPartitionGuid.id;

    let request;
    if (!this.data.server) {
      request = this.httpService.createReportingServer(this.formGroup.value)
    } else {
      request = this.httpService.updateReportingServer(this.formGroup.value, this.data.server.serverPartionGuid)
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
