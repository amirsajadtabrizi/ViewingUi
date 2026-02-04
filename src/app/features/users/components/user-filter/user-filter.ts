import {Component, EventEmitter, Output} from '@angular/core';
import {AsyncPipe} from '@angular/common';
import {FormGroup} from '@angular/forms';
import {catchError, forkJoin, lastValueFrom, of, Subject, take, takeUntil, BehaviorSubject} from 'rxjs';

import {FormSet} from '@shared/form';
import {FormComponent} from '@shared/form/components';
import {EnumTools, isEqualTwoObject} from '@shared/utilities';

import {RoleEnum, UserStatusEnum} from '@users/enums';
import {UserHttp} from '@users/services';
import {IRoleUser, IUserFilter} from '@users/models';

@Component({
  selector: 'app-user-filter',
  imports: [
    FormComponent,
    AsyncPipe
  ],
  template: `
    <div class="filter-main" [class]="filterToggleValue ? 'd-flex-column' : 'd-flex-row'" #mainFilter>
      <div class="filter-body" [class.open]="filterToggleValue$ | async">
        <div>
          <div class="filter-body-inner">
            @if (userFilterFormElements && userFilterFormElements[0].fields.length > 0) {
              <app-form [formArrayContent]="userFilterFormElements" (formCreated)="getForm($event)"></app-form>
            }
          </div>
        </div>
      </div>
      @if (userFilterFormElements && userFilterFormElements[0].fields.length && mainFilter.offsetWidth+16 <= userFilterFormElements[0].fields.length*205) {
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
  providers: [UserHttp],
  styles: `
    .filter-main {
      display: flex;
      align-items: end;
      gap: 8px;
      position: relative;
    }
    .filter-body {
      flex: 1 1 auto;
      width: 100%;
    }

    .filter-body.open .filter-body-inner {
        height: 100%;
        padding-bottom: 1px;
      }

    .filter-body-inner {
      height: 60px;
      overflow: hidden;
      //transition: height 0.2s cubic-bezier(0.000, 0.795, 0.000, 1.000);
    }

    .filter-toggle {
      display: flex;
      gap: 5px;
      align-items: center;
      justify-content: flex-end;
      height: 18px;
      width: 80px;
      min-width: 80px;
      cursor: pointer;
    }

    .filter-toggle svg {
      width: 12px;
      height: 12px;
    }
  `
})
export class UserFilter {
  userFilterFormElements!: FormSet[];
  userFilterFormGroup!: FormGroup;
  userFormValue!: IUserFilter;
  enumMap: any = {};
  private _roles$: BehaviorSubject<IRoleUser[]> = new BehaviorSubject<IRoleUser[]>([{id: 0, value: 'All'}]);
  roles$ = this._roles$.asObservable();

  private _filterToggleValue$ = new BehaviorSubject<boolean>(false);
  filterToggleValue$ = this._filterToggleValue$.asObservable();
  private _filterToggleTitle$ = new BehaviorSubject<{title: string, icon: string, color: string}>({title: 'more', icon: '#chevron-down', color: 'var(--blueNew)'});
  filterToggleTitle$ = this._filterToggleTitle$.asObservable();

  destroy$: Subject<boolean> = new Subject<boolean>();

  @Output() filteredValueEmitter = new EventEmitter<IUserFilter>();

  constructor(private userHttp: UserHttp) {}

  get roles() {
    return this._roles$.value;
  }

  get filterToggleValue() {
    return this._filterToggleValue$.getValue();
  }

  ngOnInit() {
    this.makeUserFilterFormElement();
  }

  async makeUserFilterFormElement(): Promise<void> {
    this.userFilterFormElements = [
      {
        minWidth: '189px',
        cssClass: 'gap-filter-screener',
        fields:
          [
            {
              key: 'isActive',
              label: 'User Status',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '189px',
              maxWidth: '189px',
              controlType: 'select',
              value: UserStatusEnum.All,
              dropDownValueField: 'value',
              dropDownDescriptionField: 'label',
              list: EnumTools.convertEnumToArray(UserStatusEnum, '', '', false).map(m => {
                return {value: m.id, label: m.name};
              })
            },
            {
              key: 'roleId',
              label: 'User Role',
              gridCssClass: 'd-flex-column mt-label-0 without-error',
              width: '189px',
              maxWidth: '189px',
              controlType: 'select',
              value: RoleEnum.All,
              dropDownValueField: 'id',
              dropDownDescriptionField: 'value',
              list$: this.roles$
            }
          ]
      }
    ];
    this.enumMap = await lastValueFrom(this.getEnumMap().pipe(take(1), takeUntil(this.destroy$)));
    if(this.enumMap.roles) {
      this._roles$.next([...this.roles, ...this.enumMap.roles]);
    }
  }

  private getEnumMap(){
    const roleOfUsers = this.userHttp.getRoleList().pipe(
      catchError(error => of(null))
    );
    return forkJoin<{ roles: any}>({roles: roleOfUsers});
  }

  getForm(form: FormGroup): void {
    this.userFilterFormGroup = form;
    this.userFilterFormGroup.valueChanges.pipe(takeUntil(this.destroy$)).subscribe((formValue) => {
      if(!this.userFormValue) {
        if(this.hasValueForm(formValue)) {
          this.changeValue(formValue)
        }
      } else {
        if(isEqualTwoObject(formValue, this.userFormValue)) {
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
      const field = this.userFilterFormElements[0].fields.find((field) => field.key == key);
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

  private changeValue(formValue: IUserFilter) {
    if(Object.keys(formValue).length !== 2) {
      return;
    }
    this.userFormValue = formValue;
    this.filteredValueEmitter.emit(this.userFormValue);
  }

  isFixedFormFields(mainFilter: HTMLElement): boolean {
    const count = Math.trunc((mainFilter.offsetWidth + 16)/205)
    if(this.userFilterFormElements && this.userFilterFormElements[0].fields.length%count !== 0) {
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
