import {Component, HostBinding} from '@angular/core';
import {FormBase} from "@shared/form/form-base";
import {FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-toggle',
  templateUrl: './toggle.component.html',
  styleUrls: ['./toggle.component.scss'],
  standalone: true,
  imports:[
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class ToggleComponent {
  field!: FormBase;
  form!: FormGroup;

  @HostBinding('class') get class() {
    if(this.field.gridCssClass == 'd-none') {
      return this.field.gridCssClass
    }
    return
  }
}
