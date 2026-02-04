import {
  Component,
  ViewChild,
} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatSelect, MatSelectModule} from "@angular/material/select";
import {MatDividerModule} from "@angular/material/divider";
import {MatInputModule} from "@angular/material/input";
import {BehaviorSubject, Observable, Subject, takeUntil} from "rxjs";

import {FormBase} from "@shared/form/form-base";
import {ActionButtonComponent} from "@shared/action-button/components";
import {ActionButtonStyle, IActionButton} from "@shared/action-button/models";
import {NgForOf, NgIf} from "@angular/common";

@Component({
  selector: 'app-combo-checkbox',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatSelectModule,
    FormsModule,
    MatInputModule,
    ReactiveFormsModule,
    MatDividerModule,
    ActionButtonComponent
  ],
  templateUrl: './combo-checkbox.component.html',
  styleUrls: ['./combo-checkbox.component.scss']
})
export class ComboCheckboxComponent {
  @ViewChild('select') select!: MatSelect;
  private itemList: any[] = [];

  field!: FormBase;
  form!: FormGroup;
  dropDownValueField: string = '';
  dropDownDescriptionField: string = '';

  public control = new FormControl<string[]>([]);
  public filteredItemList: any[] = this.itemList;
  public selectedItemList: any[] = [];
  public appliedSelectedItemList: any[] = [];
  public value: string = '';

  private destroy$ = new Subject<void>();

  private _optionList$ = new BehaviorSubject<any[]>([]);
  optionList$: Observable<any[]> = this._optionList$.asObservable();
  options$!: Observable<any[]>;
  footerActions!: IActionButton[];

  get optionList() {
    return this._optionList$.getValue();
  }

  constructor() {}

  ngOnInit() {
    if (this.field) {
      this.dropDownValueField = this.field.dropDownValueField || '';
      this.dropDownDescriptionField = this.field.dropDownDescriptionField || '';
      if(this.field.hasOwnProperty('disabled')){
        if(this.field.disabled){
          this.control.disable();
        }
      }

      //StatusChange
      this.form.controls[this.field.key].statusChanges.pipe(takeUntil(this.destroy$)).subscribe(status => {
        if ((status === 'VALID' || status === 'INVALID') && this.control.disabled) {
          this.control.enable();
        }
        if(status === 'DISABLED' && this.control.enabled){
          this.control.disable();
        }
      })

      //setValidators
      if (this.field.hasOwnProperty('validators')) {
        if (this.field.validators?.length == 0) {
          return;
        } else {
          this.control.setValidators(this.bindValidations(this.field.validators));
        }
      }
    }
    this.getData();
    this.setFooterActions();

    //ValueChange
    this.form.controls[this.field.key]?.valueChanges.pipe(takeUntil(this.destroy$)).subscribe((val) => {
      if(val == '') {
        this.form.controls[this.field.key].setValue(undefined);
        this.control.markAsTouched();
        return;
      }
      if(!val) val = [];
      let isEqual;
      if(val.length) {
        isEqual = val.every((item: any) =>
          this.appliedSelectedItemList.map(option => option[this.dropDownValueField]).includes(item)
        );
        if(isEqual && this.appliedSelectedItemList.length == val.length) {
          return
        } else {
          const filteredValue = this.itemList.filter(item => val.includes(item[this.dropDownValueField]))
          filteredValue.forEach((item) => this.itemClicked(item, false))
        }
      } else {
        if(this.appliedSelectedItemList.length == val.length) {
          return;
        } else {
          this.deselectAll()
        }
      }
    })
  }

  bindValidations(validations: any) {
    if (validations.length > 0) {
      const validList: any[] = [];
      validations.forEach((valid: any) => {
        validList.push(valid.validator);
      });
      return Validators.compose(validList);
    }
    return null;
  }

  setFooterActions() {
    this.footerActions = [
      {
        isGridButton: false,
        label: 'Remove',
        displayClass:  'w-55',
        cssClass: `${ActionButtonStyle.header.cssClass.Cancel} w-100 gap-8`,
        //icon: ActionButtonStyle.filterRow.icon.Delete,
        key: 'DeselectAllOption',
        onClick: () => this.deselectAll()
      },
      {
        isGridButton: false,
        label: 'Submit',
        displayClass:  'w-45',
        cssClass: `${ActionButtonStyle.header.cssClass.Add} w-100 gap-8`,
        //icon: ActionButtonStyle.filterRow.icon.Delete,
        key: 'SelectOption',
        onClick: () => this.submit()
      }
    ]
  }

  private submit() {
    this.appliedSelectedItemList = [...this.selectedItemList];
    this.setValueFormField(this.selectedItemList);
    this.closeMatSelectPanel();
  }

  private deselectAll() {
    this.control.setValue([]);
    this.selectedItemList = [];
    this.appliedSelectedItemList = [];
    this.setValueFormField(this.selectedItemList);
    this.closeMatSelectPanel();
  }

  private closeMatSelectPanel() {
    if (this.select) {
      this.select.close();  // Close the mat-select panel
    }
  }

  private setValueFormField(selectedItemList: any[]) {
    const value = this.dropDownValueField && this.dropDownValueField !== '' ? this.selectedItemList.map((val) => val[this.dropDownValueField]) : this.selectedItemList;
    this.form.get(this.field.key)?.setValue(value)
  }

  itemClicked(item: any, setValueFormField = true) {
    if (!this.selectedItemList.map((val) => val[this.dropDownDescriptionField]).includes(item[this.dropDownDescriptionField])) {
      this.selectedItemList.push(item);
    } else {
      this.selectedItemList = this.selectedItemList.filter((val) => val[this.dropDownDescriptionField] !== item[this.dropDownDescriptionField])
    }
    this.control.setValue([...this.selectedItemList]);
    if(!setValueFormField) {
      this.appliedSelectedItemList = [...this.selectedItemList];
    }
  }

  toggleSelectAll() {
    if (this.isAllSelected()) {
      if(this.filteredItemList.length == this.itemList.length) {
        this.control.setValue([]);
        this.selectedItemList = [];
      } else {
        const selectedItemList = this.selectedItemList.filter(item => !this.filteredItemList.map((val) => val[this.dropDownDescriptionField]).includes(item[this.dropDownDescriptionField]));
        this.control.setValue([...selectedItemList]);
        this.selectedItemList = [...selectedItemList];
      }
    } else {
      if(this.filteredItemList.length == this.itemList.length) {
        this.control.setValue([...this.filteredItemList]);
        this.selectedItemList = [...this.filteredItemList];
      } else  {
        this.control.setValue([...this.selectedItemList, ...this.filteredItemList]);
        this.selectedItemList = [...this.selectedItemList, ...this.filteredItemList];
      }
    }
    //this.setValueFormField(this.selectedItemList);
  }

  isAllSelected(): any {
    const selectedValues = this.selectedItemList || [];
    const allSelected = this.filteredItemList.every((item) =>
      selectedValues.includes(item)
    );
    return allSelected;
  }

  isSomeSelected(): any {
    const selectedValues = this.selectedItemList || [];
    const someSelected = this.filteredItemList.some((item) =>
      selectedValues.includes(item)
    );
    return someSelected;
  }

  onFilterChange(event: any) {
    const lowercasedEvent = (event || '').toLowerCase();
    this.filteredItemList = this.itemList.filter((x: any) =>
      x[this.dropDownDescriptionField].toLowerCase().includes(lowercasedEvent)
    );
  }

  sortArrayFromSelectedOptions(mainArray: any[], selectedArray: any[]) {
    mainArray = mainArray.sort((a, b) => a[this.dropDownDescriptionField].localeCompare(b[this.dropDownDescriptionField]))
    const selectedArr = new Set(selectedArray);
    mainArray.sort((a, b) => {
      const aIsSelected = selectedArr.has(a);
      const bIsSelected = selectedArr.has(b);
      if (aIsSelected === bIsSelected) {
        return 0; // If both have the same selection status, maintain their order
      }
      return aIsSelected ? -1 : 1; // Selected items come first
    });
    return mainArray;
  }

  clearFilter(isClosed = false) {
    this.value = '';
    this.filteredItemList = this.itemList;
    if(isClosed) {
      if(this.appliedSelectedItemList.length > 0) {
        this.selectedItemList = [...this.appliedSelectedItemList];
        this.control.setValue([...this.appliedSelectedItemList]);
      } else {
        this.control.setValue([]);
        this.selectedItemList = [];
      }
    }
  }


  getData() {
    if (this.field.list$) {
      this.field.list$.pipe(takeUntil(this.destroy$)).subscribe((data: any) => {
        this._optionList$.next([...new Map(data.map((v: any) => [v[this.dropDownValueField], v])).values()]);
        this.optionList.map((option) => {
          if(!option.hasOwnProperty('select')) {
            option.selected = false
          } else {
            option.selected = option.select
          }
        });
        //this.filteredOptions$ = of(this.optionList.slice());
        this.options$ = this.optionList$;
        this.itemList = this.optionList;
        this.filteredItemList = this.itemList
        //this.mainData = this.optionList;
        //this.changeFilterValue();
      });
    }
  }

  setFirstSelectedItem(val: any) {
    if(val) {
      return val[this.dropDownDescriptionField];
    } else {
      return ''
    }
  }

  setMaxWidth(customSelect: HTMLElement) {
    return this.appliedSelectedItemList.length > 1 ? customSelect.offsetWidth - (90 + (this.appliedSelectedItemList?.length?.toString()?.split('')?.length*6) + (this.field?.label && this.field?.label?.toString()?.split('')?.length <= 10 ? this.field?.label?.toString()?.split('')?.length*7 : 28)) : customSelect.offsetWidth - 40
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
