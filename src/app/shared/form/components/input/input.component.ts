import {Component, HostBinding} from '@angular/core';
import {FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import { FormBase } from '@shared/form/form-base';
import {Commas} from "@shared/utilities";
import {MatFormFieldModule} from "@angular/material/form-field";
import {CommonModule} from "@angular/common";
import {MatInputModule} from "@angular/material/input";
import {AutocompleteOffDirective} from "@shared/form/directives/autocomplete-off.directive";


@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  standalone: true,
  imports: [
    MatFormFieldModule,
    CommonModule,
    MatInputModule,
    FormsModule,
    AutocompleteOffDirective,
    ReactiveFormsModule
  ]
})
export class InputComponent {

  field!: FormBase;
  form!: FormGroup;
  isShow = false;

  /*@HostBinding('class') get class() {
    if(this.field.gridCssClass == 'd-none') {
      return this.field.gridCssClass
    }
    return
  }*/

  noSpaceKey($event: KeyboardEvent) {
    if (!this.field.hasOwnProperty('noSpace') || !this.field.noSpace) {
      return;
    }

    if (this.field.hasOwnProperty('noSpace') && this.field.noSpace) {
      if($event['keyCode'] == 32) {
        $event.preventDefault();
      }
    }
  }

  focus(input: any, name: string) {
    let element = document.getElementById(name) as any;
    if (this.field.hasOwnProperty('inputClass') && this.field.inputClass == 'number-input') {
      input.type = 'text';
      if(element) {
        element.selectionStart = input.value.length;
        element.selectionEnd = input.value.length;
      }
      input.type = 'number';
    }
  }

  onlyNumber(input: HTMLInputElement) {
    if (!this.field.hasOwnProperty('onlyNumber') || !this.field.onlyNumber) {
      return;
    }

    if (this.field.hasOwnProperty('onlyNumber') && this.field.onlyNumber) {
      if (this.form) {
        const value = this.removeCommas(input.value);
        if (!this.checkDec(value)) {
          input.value = input.value.substring(0, input.value.length - 1);
          this.form.controls[this.field.key].setValue(input.value);
        } else {
          if (input.value == '00') {
            input.value = input.value.substring(0, input.value.length - 1);
          } else if (input.value !== '') {
            input.value = this.addCommas(value);
          }
          this.form.controls[this.field.key].setValue(input.value);
        }
      }
    }
  }

  checkDec(el: any) {
    const ex = /^[0-9][0-9]*$/;
    if (ex.test(el) === false) {
      return false;
    } else {
      return true;
    }
  }

  addCommas(val: number): string {
    return Commas.addCommas(val.toString());
  }

  removeCommas(val: string): number {
    return +Commas.removeCommas(val);
  }

  changeType(type: string, element: HTMLInputElement) {
    this.isShow = !this.isShow;
    element.type = type
  }

}
