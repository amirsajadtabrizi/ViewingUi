import { Component } from '@angular/core';
import {FormBase} from "@shared/form/form-base";
import {FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatError, MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-textarea',
  templateUrl: './textarea.component.html',
  styleUrls: ['./textarea.component.scss'],
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    CommonModule,
    MatError,
    ReactiveFormsModule
  ]
})
export class TextareaComponent {
  field!: FormBase;
  form!: FormGroup;
}
