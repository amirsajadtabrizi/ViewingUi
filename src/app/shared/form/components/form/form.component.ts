import {Component, EventEmitter, Input, Output} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, Validators} from '@angular/forms';
import {debounceTime, map, Subject, takeUntil} from 'rxjs';
import {FormBase, FormSet} from '@shared/form/form-base';
import {CommonModule} from "@angular/common";
import {DynamicFieldDirective} from "@shared/form/directives/dynamic-field.directive";

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DynamicFieldDirective,
    FormsModule
  ]
})
export class FormComponent {

  _formArrayContent!: FormSet[];
  get formArrayContent(): FormSet[] {
    return this._formArrayContent;
  }
  form: FormGroup | undefined;
  destroy$: Subject<boolean> = new Subject<boolean>();

  @Input() fields!: FormBase[];
  @Input('formArrayContent') set formArrayContent(value: FormSet[]) {
    this._formArrayContent = value || [];
  }

  @Output() formCreated = new EventEmitter();

  get value() {
    if (this.form) {
      return this.form.value;
    }
  }
  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.form = this.createControl();
  }

  createControl() {
    const group = this.fb.group({});
    this.formArrayContent.forEach((formSet: FormSet) => {
      formSet.fields.forEach(field => {
        if (field.type === "button") return;
        const control = this.fb.control(
          {value: field.value, disabled: field.disabled},
          this.bindValidations(field.validators || [])
        );
        group.addControl(field.key, control);

        this.trimValue(field, group);
      });
    })
    this.formCreated.emit(group);
    return group;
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



  private trimValue(element: FormBase, form: FormGroup) {
    if (element.controlType == 'input' && element.type == 'text' && !element.mask) {
      form.get(element.key)?.valueChanges!.pipe(
        takeUntil(this.destroy$),
        map(value => {
          if (value?.startsWith(' ')) {
            const newValue = value?.trim();
            form.get(element.key)?.setValue(newValue, { emitEvent: false });
            return newValue;
          }
          return value;
        }),
        debounceTime(3000)
      ).subscribe((value: string) => {
        if (value?.endsWith(' ')) {
          form.get(element.key)?.setValue(value?.trim(), { emitEvent: false });
        }
      });
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

}
