import {Directive, Injector, Input, ViewContainerRef} from '@angular/core';
import { FormGroup } from '@angular/forms';
import {MAT_DATE_FORMATS} from "@angular/material/core";

import {FormBase} from '@shared/form/form-base';
import {PERSIAN_DATE_FORMATS, PERSIAN_DATE_FORMATS_Month_Year} from "@shared/form/persian-date-adapter";
import {DateComponent} from '@shared/form/components/date/date.component';
import {InputComponent} from '@shared/form/components/input/input.component';
import {ButtonComponent} from '@shared/form/components/button/button.component';
import {SelectComponent} from '@shared/form/components/select/select.component';
import {ToggleComponent} from '@shared/form/components/toggle/toggle.component';
import {TextareaComponent} from '@shared/form/components/textarea/textarea.component';
import {ComboboxComponent} from '@shared/form/components/combobox/combobox.component';
import {CheckboxComponent} from '@shared/form/components/checkbox/checkbox.component';
import {RadioButtonComponent} from '@shared/form/components/radio-button/radio-button.component';
import {ComboCheckboxComponent} from '@shared/form/components/combo-checkbox/combo-checkbox.component';
import {RangeSliderComponent} from '@shared/form/components/range-slider/range-slider.component';
import {ToggleCheckboxComponent} from '@shared/form/components/toggle-checkbox/toggle-checkbox.component';
import {Autocomplete} from '@shared/form/components/autocomplete/autocomplete';



const componentMapper = {
  input: InputComponent,
  button: ButtonComponent,
  select: SelectComponent,
  date: DateComponent,
  toggle: ToggleComponent,
  textarea: TextareaComponent,
  combobox: ComboboxComponent,
  checkbox: CheckboxComponent,
  radiobutton: RadioButtonComponent,
  comboCheckbox: ComboCheckboxComponent,
  rangeSlider: RangeSliderComponent,
  toggleCheckbox: ToggleCheckboxComponent,
  autocomplete: Autocomplete
};

@Directive({
  selector: '[appDynamicField]'
})
export class DynamicFieldDirective {

  @Input() field!: FormBase;
  @Input() minWidth!: string;
  @Input() group!: FormGroup;
  componentRef: any;
  constructor(private container: ViewContainerRef) {}
  ngOnInit() {
    if (this.field && this.field.hasOwnProperty('controlType')) {
      type ObjectKey = keyof typeof componentMapper;
      const key = this.field.controlType as ObjectKey;
      let injector;
      let index;
      if (this.field.controlType == 'date') {
        if (!this.field.hasOwnProperty('dateStartView') || this.field.dateStartView == 'month') {
          injector = Injector.create({providers: [
              {provide: MAT_DATE_FORMATS, useValue: PERSIAN_DATE_FORMATS}
            ]})
        } else {
          injector = Injector.create({providers: [
              {provide: MAT_DATE_FORMATS, useValue: PERSIAN_DATE_FORMATS_Month_Year}
            ]})
        }
      }

      this.componentRef = this.container?.createComponent(componentMapper[key], {index, injector});
      this.componentRef.instance.field = this.field;
      this.componentRef.instance.type = this.field.type;
      this.componentRef.instance.form = this.group;
      this.componentRef.location.nativeElement.style.width= this.field.width;
      this.componentRef.location.nativeElement.style.maxWidth = this.field.maxWidth || 'auto';
      this.componentRef.location.nativeElement.style.minWidth = this.minWidth || '150px';
      this.componentRef.location.nativeElement.style.flex = this.minWidth == '150px' ? '1 1' : this.minWidth == '160px' ? '1 1 auto' : '';
      if(this.field.hasOwnProperty('flex')) {
        this.componentRef.location.nativeElement.style.flex = this.field.flex;
        if(this.field.hasOwnProperty('minWidth')) {
          this.componentRef.location.nativeElement.style.minWidth = this.field.minWidth;
        }
      }
      if(this.field.cssClass?.includes('w-100-minus-5px')) {
        //this.componentRef.location.nativeElement.style.marginRight = '5px';
        this.componentRef.location.nativeElement.style.minWidth = '36px';
        if(this.field.hasOwnProperty('flex')) {
          this.componentRef.location.nativeElement.style.flex = '1.25 1.25 0';
        }
      }
      if(this.field.cssClass?.includes('cancel-btn')) {
        this.componentRef.location.nativeElement.style.minWidth = '30px';
        if(this.field.hasOwnProperty('flex')) {
          this.componentRef.location.nativeElement.style.flex = '.4 .4 0';
        }
      }
    }

  }

}
