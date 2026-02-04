import {Component, ViewChild} from '@angular/core';
import {MatSliderModule, MatSliderRangeThumb} from "@angular/material/slider";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {debounceTime, Subject, takeUntil} from "rxjs";
import {MatDividerModule} from "@angular/material/divider";
import {MatMenuModule, MatMenuTrigger} from "@angular/material/menu";

import {FormBase} from "@shared/form/form-base";
import {ActionButtonComponent} from "@shared/action-button/components";
import {ActionButtonStyle, IActionButton} from "@shared/action-button/models";
import {Commas} from "@shared/utilities";
import {greater, lesser, minMaxValidator} from "@shared/form/form-validation";

@Component({
  selector: 'app-range-slider',
  imports: [
    MatSliderModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    FormsModule,
    MatDividerModule,
    ActionButtonComponent,
    MatMenuModule
  ],
  templateUrl: './range-slider.component.html',
  styleUrl: './range-slider.component.scss'
})
export class RangeSliderComponent {

  @ViewChild(MatMenuTrigger) trigger!: MatMenuTrigger;
  @ViewChild('startThumb') startThumb!: MatSliderRangeThumb;
  @ViewChild('endThumb') endThumb!: MatSliderRangeThumb;

  field!: FormBase;
  form!: FormGroup;
  min!: number;
  max!: number;
  footerActions!: IActionButton[];
  minValue!: number;
  maxValue!: number;
  openMenu = false;
  private destroy$ = new Subject<void>();

  mainFormControl = new FormControl('');
  toFormControl = new FormControl('');
  fromFormControl = new FormControl('');
  startThumb$ = new Subject<number>();
  endThumb$ = new Subject<number>();

  ngOnInit() {
    if(this.field && this.field.hasOwnProperty('max') && this.field.hasOwnProperty('min')) {
      if(typeof this.field.min === "number") {
        this.setMinMax(this.field.min, true);
      }

      if(typeof this.field.max === "number") {
        this.setMinMax(this.field.max, false);
      }

      if(typeof this.field.min === "object") {
        this.field.min.pipe(takeUntil(this.destroy$)).subscribe((val: any) => {
          if(typeof val === "number") {
            this.setMinMax(val, true);
          }
        })
      }

      if(typeof this.field.max === "object") {
        this.field.max.pipe(takeUntil(this.destroy$)).subscribe((val: any) => {
          if(typeof val === "number") {
            this.setMinMax(val, false);
          }
        })
      }

    }
    if(this.field.hasOwnProperty('disabled')){
      if(this.field.disabled){
        this.mainFormControl.disable();
      }
    }
    this.form.controls[this.field.key].statusChanges.pipe(takeUntil(this.destroy$)).subscribe(status => {
      if (status === 'VALID' && this.mainFormControl.disabled) {
        this.mainFormControl.enable();
      }
      if(status === 'DISABLED' && this.mainFormControl.enabled){
        this.mainFormControl.disable();
      }
    })
    this.setFooterActions();
    this.form.controls[this.field.key].valueChanges.pipe(takeUntil(this.destroy$)).subscribe((val: any) => {
      if(val) {
        this.setDefaultValue(val);
      } else {
        this.setDefaultValue(`${this.min},${this.max}`);
        if(this.mainFormControl.value) {
          this.mainFormControl.reset();
        }
      }
    })

    if(this.field.hasOwnProperty('value') && typeof this.field.value == "string") {
      this.setDefaultValue(this.field.value);
      this.mainFormControl.setValue(`${this.convertNegativeNumber(this.minValue)} تا ${this.convertNegativeNumber(this.maxValue)}`)
      this.form.controls[this.field.key].setValue(`${this.minValue},${this.maxValue}`);
    }

    this.startThumb$.pipe(takeUntil(this.destroy$), debounceTime(10)).subscribe((val: any) => {
      if(val == this.minValue) {
        return;
      } else {
        if(this.fromFormControl.valid) {
          this.startThumb.value = this.minValue;
        }
      }
    })

    this.endThumb$.pipe(takeUntil(this.destroy$), debounceTime(10)).subscribe((val: any) => {
      if(val == this.maxValue) {
        return;
      } else {
        if(this.toFormControl.valid) {
          this.endThumb.value = this.maxValue;
        }
      }
    })

  }

  private setDefaultValue(defaultValue: string) {
    const value = defaultValue.split(",");
    if(value.length == 2) {
      if(this.minValue && this.minValue == +value[0] && this.maxValue && this.maxValue == +value[1]) {
        return;
      }
      this.minValue = +value[0];
      this.maxValue = +value[1];
      this.fromFormControl.setValue(value[0]);
      this.toFormControl.setValue(value[1]);
    }
  }

  private setMinMax(value: number, isMin: boolean) {
    if(isMin) {
      this.min = value;
      this.minValue = value;
      //this.startThumb$.next(this.minValue);
    } else {
      this.max = value;
      this.maxValue = value;
      //this.endThumb$.next(this.maxValue);
    }

    this.toFormControl.setValidators([Validators.required, minMaxValidator(this.min, this.maxValue), greater(this.fromFormControl)]);
    this.toFormControl.setValue(String(this.maxValue));
    this.fromFormControl.setValidators([Validators.required, minMaxValidator(this.minValue, this.max), lesser(this.toFormControl)]);
    this.fromFormControl.setValue(String(this.minValue))

  }

  setFooterActions() {
    this.footerActions = [
      {
        isGridButton: false,
        label: 'تایید',
        displayClass:  'w-50',
        cssClass: `${ActionButtonStyle.header.cssClass.Accept} w-100 gap-8`,
        //icon: ActionButtonStyle.filterRow.icon.Delete,
        key: 'SubmitRange',
        onClick: () => this.submit()
      },
      {
        isGridButton: false,
        label: 'حذف فیلتر',
        displayClass:  'w-50',
        cssClass: `${ActionButtonStyle.header.cssClass.Cancel} w-100 gap-8`,
        //icon: ActionButtonStyle.filterRow.icon.Delete,
        key: 'RemoveRange',
        onClick: () => this.reset()
      }
    ]
  }

  private reset() {
    this.openMenu = false;
    this.setMinMax(this.min, true);
    this.setMinMax(this.max, false);
    //this.mainFormControl.setValue(`${this.convertNegativeNumber(this.min)} تا ${this.convertNegativeNumber(this.max)}`);
    //this.form.controls[this.field.key].setValue(`${this.min},${this.max}`);
    this.mainFormControl.reset();
    this.form.controls[this.field.key].reset();
    if(this.trigger) this.trigger.closeMenu();
  }

  private submit() {
    this.openMenu = false;
    if(this.toFormControl.invalid || this.fromFormControl.invalid) {
      return;
    }
    this.mainFormControl.setValue(`${this.convertNegativeNumber(this.minValue)} تا ${this.convertNegativeNumber(this.maxValue)}`)
    this.form.controls[this.field.key].setValue(`${this.minValue},${this.maxValue}`);
    if(this.trigger) this.trigger.closeMenu();
  }

  onlyNumber(input: HTMLInputElement, control: string, startThumbValue: number, endThumbValue: number) {
    const value = this.removeCommas(input.value);
    if (!this.checkDec(String(value))) {
      input.value = input.value.substring(0, input.value.length - 1);
    } else {
      if (input.value.startsWith('0')) {
        if(input.value == '00') {
          input.value = input.value.substring(0, input.value.length - 1);
        } else if(input.value.startsWith('0.') || input.value == '0') {
          input.value = this.addCommas(value);
        } else {
          input.value = this.addCommas(input.value.replace('0', ''));
        }
      } else if(input.value.startsWith('-0')) {
        if(input.value.startsWith('-0.')  || input.value == '-0') {
          input.value = this.addCommas(value);
        } else {
          input.value = this.addCommas(input.value.replace('0', ''));
        }
      } else if (input.value !== '') {
        input.value = this.addCommas(value);
      }
    }
    const val = +this.removeCommas(input.value);
    if(control == 'to') {
      this.maxValue = val;
      this.startThumb$.next(startThumbValue);
    }
    if(control == 'from') {
      this.minValue = val;
      this.endThumb$.next(endThumbValue);
    }
  }

  private checkDec(el: any) {
    const ex = /^[0-9.-]*$/;
    const ex1 = /^-[^-]*$/;
    const ex2 = /^[^.]*\.[^.]*$/;
    if(el.includes('-') && el.includes('.')) {
      return ex.test(el) && ex1.test(el) && ex2.test(el);
    } else if(el.includes('-') && !el.includes('.')) {
      return ex.test(el) && ex1.test(el);
    } else if(el.includes('.') && !el.includes('-')) {
      return ex.test(el) && ex2.test(el);
    } else {
      return ex.test(el);
    }
  }

  private addCommas(val: any): string {
    return Commas.addCommas(val.toString());
  }

  private removeCommas(val: string) {
    return Commas.removeCommas(val);
  }

  private convertNegativeNumber(number: number) {
    if(number < 0) {
      return `${Math.abs(number).toLocaleString('fa')}-`;
    } else return number.toLocaleString('fa');
  }

  closeDropdown() {
    if(this.openMenu) {
      if(this.form.controls[this.field.key].value) {
        const value = this.form.controls[this.field.key].value.split(',');
        this.mainFormControl.setValue(`${this.convertNegativeNumber(value[0])} تا ${this.convertNegativeNumber(value[1])}`);
        this.form.controls[this.field.key].setValue(this.form.controls[this.field.key].value);
      } else {
        //this.mainFormControl.setValue(`${this.convertNegativeNumber(this.min)} تا ${this.convertNegativeNumber(this.max)}`);
        //this.form.controls[this.field.key].setValue(`${this.min},${this.max}`);
        this.mainFormControl.reset();
        this.form.controls[this.field.key].reset();
      }
    }
    this.openMenu = false;
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  protected readonly String = String;
  protected readonly Number = Number;
}
