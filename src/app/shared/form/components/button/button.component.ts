import { Component } from '@angular/core';
import {FormBase} from "@shared/form/form-base";
import {FormGroup} from "@angular/forms";
import {MatTooltipModule} from "@angular/material/tooltip";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  standalone: true,
  imports:[
    MatTooltipModule,
    CommonModule
  ]
})
export class ButtonComponent {

  field!: FormBase;
  form!: FormGroup;

  buttonClick() {
    if(this.field && this.form) {
      // @ts-ignore
      this.field.onClick(this.form)
    }
  }

}
