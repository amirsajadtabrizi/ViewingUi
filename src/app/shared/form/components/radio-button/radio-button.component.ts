import { Component } from '@angular/core';
import {FormBase} from "@shared/form/form-base";
import {FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {MatRadioModule} from "@angular/material/radio";

@Component({
  selector: 'app-radio-button',
  templateUrl: './radio-button.component.html',
  styleUrls: ['./radio-button.component.scss'],
  standalone: true,
  imports:[
    CommonModule,
    MatRadioModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class RadioButtonComponent {
  field!: FormBase;
  form!: FormGroup;
}
