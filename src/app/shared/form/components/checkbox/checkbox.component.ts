import { Component } from '@angular/core';
import {FormBase} from "@shared/form/form-base";
import {FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";

@Component({
  selector: 'app-checkbox',
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss'],
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule]
})
export class CheckboxComponent {
  field!: FormBase;
  form!: FormGroup;
}
