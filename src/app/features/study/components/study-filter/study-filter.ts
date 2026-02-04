import {Component, EventEmitter, Output} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {BehaviorSubject, of, Subject, takeUntil} from 'rxjs';
import {AsyncPipe} from '@angular/common';

import {FormSet} from '@shared/form';
import {EnumTools, isEqualTwoObject} from '@shared/utilities';
import {FormComponent} from '@shared/form/components';
import {IStudyFilter} from '@study/models';
import {AttachmentStatusEnum, ModalityEnum, RoleEnum} from '@study/enums';
import {RouteTags} from '@core/enums';

@Component({
  selector: 'app-study-filter',
  imports: [
    AsyncPipe,
    FormComponent
  ],
  template: `
    <div class="filter-main" [class]="filterToggleValue ? 'd-flex-column' : 'd-flex-row'" #mainFilter>
      <div class="filter-body" [class.open]="filterToggleValue$ | async">
        <div>
          <div class="filter-body-inner">
            @if (studyFilterFormElements && studyFilterFormElements[0].fields.length > 0) {
              <app-form [formArrayContent]="studyFilterFormElements" (formCreated)="getForm($event)"></app-form>
            }
          </div>
        </div>
      </div>
      @if (studyFilterFormElements && studyFilterFormElements[0].fields.length && mainFilter.offsetWidth+16 <= studyFilterFormElements[0].fields.length*205) {
        @let filterToggleTitle = filterToggleTitle$ | async;
        @if (filterToggleTitle) {
          <div class="filter-toggle"
               [style]="filterToggleValue && isFixedFormFields(mainFilter) ? {'position': 'absolute', 'bottom': '0'} : {'position': 'relative', 'bottom': '0'}"
               (click)="toggleFilter()">
            <span [style.color]="filterToggleTitle?.color">{{filterToggleTitle?.title}}</span>
            <svg [attr.stroke]="filterToggleTitle?.color">
              <use [attr.xlink:href]="filterToggleTitle?.icon"></use>
            </svg>
          </div>
        }
      }
    </div>
  `,
  styleUrl: 'study-filter.scss'
})
export class StudyFilter {
  studyFilterFormElements!: FormSet[];
  studyFilterFormGroup!: FormGroup;
  studyFormValue!: IStudyFilter;
  enumMap: any = {};

  private _filterToggleValue$ = new BehaviorSubject<boolean>(false);
  filterToggleValue$ = this._filterToggleValue$.asObservable();
  private _filterToggleTitle$ = new BehaviorSubject<{title: string, icon: string, color: string}>({title: 'more', icon: '#chevron-down', color: 'var(--blueNew)'});
  filterToggleTitle$ = this._filterToggleTitle$.asObservable();

  destroy$: Subject<boolean> = new Subject<boolean>();

  @Output() filteredValueEmitter = new EventEmitter<IStudyFilter>();
  idProperties = ['typistUserId', 'radiologistUserId', 'imagingServiceId']

  get filterToggleValue() {
    return this._filterToggleValue$.getValue();
  }

  ngOnInit() {
    this.makeStudyFilterFormElement();
  }

  async makeStudyFilterFormElement(): Promise<void> {
    this.studyFilterFormElements = [
      {
        minWidth: '182px',
        cssClass: 'gap-filter-screener',
        fields:
          [
            {
              key: 'serverPartionGUID',
              label: 'Server Partition',
              controlType: 'autocomplete',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '182px',
              maxWidth: '182px',
              placeHolder: 'please select server partition ...',
              dropDownValueField: 'serverPartionGuid',
              dropDownDescriptionField: 'name',
              serviceName: `${RouteTags.ReportingServer}GetPagedList?`,
              queryParams: 'page=1&pageSize=10&serverName=',
            },
            {
              key: 'PatientId',
              label: 'Patient Code',
              controlType: 'input',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '182px',
              maxWidth: '182px',
              placeHolder: 'enter patientCode ...',
            },
            {
              key: 'patientsName',
              label: 'Patients Name',
              controlType: 'input',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '182px',
              maxWidth: '182px',
              placeHolder: 'enter patientName ...',
            },
            {
              key: 'studyStartDate',
              label: 'Start Date',
              controlType: 'date',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '182px',
              maxWidth: '182px',
              placeHolder: 'select startDate ...',
              max: new Date(),
              //dateStartView: 'multi-year',
              //dateSidebar: 'hide'
            },
            {
              key: 'StudyEndDate',
              label: 'End Date',
              controlType: 'date',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '182px',
              maxWidth: '182px',
              placeHolder: 'select endDate ...',
              max: new Date(),
              //dateStartView: 'multi-year',
              //dateSidebar: 'hide'
            },
            {
              key: 'status',
              label: 'Study Status',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '182px',
              maxWidth: '182px',
              controlType: 'select',
              value: AttachmentStatusEnum.All,
              placeHolder: 'select status ...',
              dropDownValueField: 'value',
              dropDownDescriptionField: 'label',
              list: EnumTools.convertEnumToArray(AttachmentStatusEnum, '', '', false).map(m => {
                return {value: m.id, label: m.name};
              })
            },
            {
              key: 'modality',
              label: 'Modality',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '182px',
              maxWidth: '182px',
              controlType: 'comboCheckbox',
              placeHolder: 'select modality ...',
              dropDownValueField: 'value',
              dropDownDescriptionField: 'label',
              list$: of(EnumTools.convertEnumToArray(ModalityEnum, '', '', false).map(m => {
                return {value: m.id, label: m.name};
              }))
            },
            {
              key: 'typistUserId',
              label: 'Typist',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '182px',
              maxWidth: '182px',
              placeHolder: 'select typist ...',
              controlType: 'autocomplete',
              dropDownValueField: 'id',
              dropDownDescriptionField: 'displayName',
              serviceName: `${RouteTags.User}GetPagedList?`,
              queryParams: `page=1&pageSize=10&roleId=${RoleEnum.Typist}&lastName=`,
            },
            {
              key: 'radiologistUserId',
              label: 'Radiologist',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '182px',
              maxWidth: '182px',
              controlType: 'autocomplete',
              placeHolder: 'select radiologist ...',
              dropDownValueField: 'id',
              dropDownDescriptionField: 'displayName',
              serviceName: `${RouteTags.User}GetPagedList?`,
              queryParams: `page=1&pageSize=10&roleId=${RoleEnum.Radiologist}&lastName=`,
            },
            /*{
              key: 'limitationDate',
              label: 'Limitation Date',
              controlType: 'date',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '182px',
              maxWidth: '182px',
              placeHolder: 'please select limitationDate ...',
              //max: new Date(),
              //dateStartView: 'multi-year',
              //dateSidebar: 'hide'
            },*/
            {
              key: 'imagingServiceId',
              label: 'Imaging Service',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '182px',
              maxWidth: '182px',
              controlType: 'autocomplete',
              placeHolder: 'select imagingService ...',
              dropDownValueField: 'id',
              dropDownDescriptionField: 'name',
              serviceName: `${RouteTags.ImagingService}GetPagedList?`,
              queryParams: `page=1&pageSize=10&serviceName=`,
            },
            {
              key: 'submit',
              label: 'Search',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '182px',
              maxWidth: '182px',
              controlType: 'button',
              onClick: (e) => this.submit(e.value),
              button: {type: 'flat'},
              cssClass: 'btn-success mr-auto',
            }
          ]
      }
    ];
    /*this.enumMap = await lastValueFrom(this.getEnumMap().pipe(take(1), takeUntil(this.destroy$)));
    if(this.enumMap.roles) {
      //this._roles$.next([...this.roles, ...this.enumMap.roles]);
    }*/
  }

  private submit(obj: any) {
    const result: any = {};

    for (const key in obj) {
      if (obj[key] === null || obj[key] === undefined) continue; // فیلتر null/undefined

      if(key == 'serverPartionGUID') {
        if(obj[key].serverPartionGUID) {
          result[key] = obj[key].serverPartionGUID
        } else {
          this.studyFilterFormGroup.controls[key].reset();
        }

      }
      else if(this.idProperties.includes(key)) {
        if(obj[key].id) {
          result[key] = obj[key].id;
        } else {
          this.studyFilterFormGroup.controls[key].reset();
        }
      }
      else if(key == 'status') {
        if(obj[key] !== AttachmentStatusEnum.All)
        result[key] = obj[key];
      }
      else if(key.includes('Date')) {
        result[key] = Number(String(new Date(obj[key]).setHours(0,0,0,0)).slice(0, 8));
      }
      else {
        result[key] = obj[key];
      }
    }

    if(Object.keys(result).length > 0) {
      this.filteredValueEmitter.emit(result);
    }
  }

  private getEnumMap(){
    /*const roleOfUsers = this.studyHttp.getRoleList().pipe(
      catchError(error => of(null))
    );
    return forkJoin<{ roles: any}>({roles: roleOfUsers});*/
    return of([])
  }

  getForm(form: FormGroup): void {
    this.studyFilterFormGroup = form;
    this.studyFilterFormGroup.valueChanges.pipe(takeUntil(this.destroy$)).subscribe((formValue) => {
      if(!this.studyFormValue) {
        if(this.hasValueForm(formValue)) {
          this.changeValue(formValue)
        }
      } else {
        if(isEqualTwoObject(formValue, this.studyFormValue)) {
          return
        } else {
          this.changeValue(formValue)
        }
      }
    })
  }

  private hasValueForm(value: any) {
    let result = false;
    let count = 0;
    Object.keys(value).forEach(key => {
      const field = this.studyFilterFormElements[0].fields.find((field) => field.key == key);
      if(field) {
        switch (field.controlType) {
          case 'select':
            if(value[key] && value[key] !== 0) {
              result = result || true
              count++;
            }
            break;
          case 'comboCheckbox':
            if(value[key] && value[key].length) {
              result = result || true
              count++;
            }
            break;
          case 'date':
            if(value[key]) {
              result = result || true
              count++;
            }
            break;
        }
      }
    });
    /*if(count !== 0) {
      this.countFormFilterEmitter.emit(count)
    }*/
    return result
  }

  private changeValue(formValue: IStudyFilter) {
    if(Object.keys(formValue).length !== 2) {
      return;
    }
    this.studyFormValue = formValue;
    this.filteredValueEmitter.emit(this.studyFormValue);
  }

  isFixedFormFields(mainFilter: HTMLElement): boolean {
    const count = Math.trunc((mainFilter.offsetWidth + 16)/205)
    if(this.studyFilterFormElements && this.studyFilterFormElements[0].fields.length%count !== 0) {
      return true
    } else {
      return false
    }
  }

  toggleFilter() {
    if(this.filterToggleValue) {
      this._filterToggleValue$.next(false);
      this._filterToggleTitle$.next({title: 'more', icon: '#chevron-down', color: 'var(--blueNew)'});
    } else {
      this._filterToggleValue$.next(true);
      this._filterToggleTitle$.next({title: 'less', icon: '#chevron-up', color: 'var(--blueNew)'});
    }
  }

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }
}
