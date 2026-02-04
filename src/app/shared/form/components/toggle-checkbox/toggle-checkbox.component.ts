import {Component, computed, ElementRef, signal, ViewChild} from '@angular/core';
import {MatDivider} from "@angular/material/divider";
import {MatFormField} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatMenu, MatMenuTrigger} from "@angular/material/menu";
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule} from "@angular/forms";
import {Subject, takeUntil} from "rxjs";

import {ActionButtonStyle, IActionButton} from "@shared/action-button/models";
import {ActionButtonComponent} from "@shared/action-button/components";
import {FormBase} from "@shared/form/form-base";

export interface Task {
  label: string;
  completed: boolean;
  id: number;
  value?: any;
  subtasks?: any[];
}

@Component({
  selector: 'app-toggle-checkbox',
  imports: [
    ActionButtonComponent,
    MatDivider,
    MatFormField,
    MatInput,
    MatMenu,
    ReactiveFormsModule,
    MatMenuTrigger
  ],
  templateUrl: './toggle-checkbox.component.html',
  styleUrl: './toggle-checkbox.component.scss'
})
export class ToggleCheckboxComponent {
  @ViewChild(MatMenuTrigger) trigger!: MatMenuTrigger;
  @ViewChild('main', {static: true}) main!: ElementRef;

  field!: FormBase;
  form!: FormGroup;
  dropDownValueField: string = '';
  dropDownDescriptionField: string = '';
  footerActions!: IActionButton[];
  mainFormControl = new FormControl('');
  toggleFormControl = new FormControl(false);
  checkboxForm!: FormGroup;
  emittedValue!: (string | number)[];
  selectedLabels!: string[];
  private destroy$ = new Subject<void>();

  task = signal<Task | null>(null);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    if(this.field) {
      if(this.field.hasOwnProperty('value') && this.field.value) {
        setTimeout(() => {
          this.form.controls[this.field.key].setValue(this.field.value);
        }, 0)
      }
      this.dropDownValueField = this.field.dropDownValueField || '';
      this.dropDownDescriptionField = this.field.dropDownDescriptionField || '';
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

      this.form.controls[this.field.key].valueChanges.pipe(takeUntil(this.destroy$)).subscribe(value => {
        if(!value || value.length === 0){
          this.mainFormControl.reset();
        }
        if(value && value.length > 0) {
          if(value.includes(this.field.toggleValue)) {
            this.selectedLabels = [];
            if(this.field.maskSuffix) {
              this.mainFormControl.setValue(this.field.maskSuffix);
            } else if(this.field.maskPrefix) {
              this.mainFormControl.setValue(this.field.maskPrefix);
            }
          } else {
            const task = this.task();
            if(task && task.subtasks && task.subtasks.length > 0){
              this.selectedLabels = [...task.subtasks].filter(subTask => value.includes(subTask.value)).map(subTask=> subTask.label);
              if(this.selectedLabels && this.selectedLabels.length > 0 && this.form.controls[this.field.key].value.length > 0) {
                this.mainFormControl.reset();
              }
            }
          }
        }
        if (value && value.length > 0 && this.emittedValue && this.emittedValue.length > 0) {
          if(this.emittedValue.length == value.length &&
          this.emittedValue.every((item) => value.includes(item))) {
            return;
          } else {
            this.setDefaultValue();
          }
        }
      })
    }
    this.toggleFormControl.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(toggleValue => {
      if (toggleValue !== null && toggleValue !== undefined) {
        if(this.checkboxForm) {
          let controls = Object.keys(this.checkboxForm.controls);
          if(toggleValue) {
            if(controls && controls.length > 0) {
              controls.forEach(control => {
                this.setUpdate(control, true);
                this.checkboxForm.controls[control].disable();
              })
            }
          } else {
            if(controls && controls.length > 0) {
              controls.forEach(control => {
                this.setUpdate(control, false);
                this.checkboxForm.controls[control].enable();
              })
            }
          }
        }
      }
    })
    this.getData();
    this.setFooterActions();
  }

  setDefaultValue() {
    if(this.form.controls[this.field.key].value){
      if(this.form.controls[this.field.key].value && this.form.controls[this.field.key].value.length > 0){
        if(this.field.hasOwnProperty('toggleValue')) {
          if(this.form.controls[this.field.key].value.includes(this.field.toggleValue)) {
            this.toggleFormControl.setValue(true);
            if(this.field.toggleValue) this.emittedValue = [this.field.toggleValue];
          } else {
            this.toggleFormControl.setValue(false);
            this.emittedValue = this.form.controls[this.field.key].value;
            this.form.controls[this.field.key].value.forEach((item: number | string) => {
              const task = this.task();
              if(task && task.subtasks && task.subtasks.length > 0) {
                const findSubTask = task.subtasks.find((val) => val.value == item);
                if(findSubTask) {
                  this.update(true, findSubTask.id);
                }
              }
            })
          }
        }
      }
    }
  }

  setUpdate(controlName: string, value: boolean) {
    if(controlName == '0') {
      this.update(value);
    } else {
      this.update(value, Number(controlName)-1);
    }
  }

  private setFooterActions() {
    this.footerActions = [
      {
        isGridButton: false,
        label: 'تایید',
        displayClass:  'w-100',
        cssClass: `${ActionButtonStyle.header.cssClass.Accept} w-100`,
        key: 'SubmitRange',
        onClick: () => this.submit()
      }
    ]
  }

  private submit() {
    if(this.toggleFormControl.value) {
      if(this.field.toggleValue) this.emittedValue = [this.field.toggleValue];
      this.form.controls[this.field.key].setValue([this.field.toggleValue]);
    } else {
      const task = this.task();
      if(task && task.subtasks && task.subtasks.length > 0) {
        const selectedValues = [...task.subtasks].filter(subTask => subTask.completed).map(subTask => subTask.value);
        this.emittedValue = selectedValues;
        this.form.controls[this.field.key].setValue(selectedValues);
      }
    }
    if(this.trigger) this.trigger.closeMenu();
  }

  getData() {
    if (this.field.list$) {
      this.field.list$.pipe(takeUntil(this.destroy$)).subscribe((data: any) => {
        data = this.sortArrayFromSelectedOptions(data, [], this.dropDownDescriptionField)
        let uniqueArray = [...new Map(data.map((v: any) => [v[this.dropDownValueField], v])).values()];
        let parentName = 'همه';
        if(this.field.parentName) {
          parentName = this.field.parentName;
        }
        const group = this.fb.group({});
        const control = this.fb.control(false);
        group.addControl('0', control);

        const signalValue: Task = {
          label: parentName,
          completed: false,
          id: 0,
          subtasks: [],
        }

        if(uniqueArray && uniqueArray.length > 0) {
          uniqueArray.map((item: any, index: number) => {
            item.completed = false;
            item.label = item[this.dropDownDescriptionField];
            item.value = item[this.dropDownValueField];
            item.id = index + 1;
            const controlItem = this.fb.control(false);
            group.addControl(String(item.id), controlItem);
            return item;
          })
          signalValue.subtasks = [...uniqueArray];
        }

        this.task.set(signalValue)
        this.checkboxForm = group;
      });
    }
  }

  readonly partiallyComplete = computed(() => {
    const task = this.task();
    if (!task?.subtasks) {
      return false;
    }
    return task.subtasks.some(t => t.completed) && !task.subtasks.every(t => t.completed);
  });

  getChecked(event: Event) {
    return (event.target as HTMLInputElement).checked;
  }


  update(completed: boolean, index?: number) {
    this.task.update((task: any) => {
      if(task !== null) {
        if (index === undefined) {
          task.completed = completed;
          task.subtasks?.forEach((t: any) => (t.completed = completed));
        } else {
          const subtask = task.subtasks.find((t: any) => t.id == index);
          if(subtask) {subtask.completed = completed;}
          const filteredSelectedSubTask = [...task.subtasks].filter((t: any) => t.completed);
          if(filteredSelectedSubTask && filteredSelectedSubTask.length > 0) {
            task.subtasks = this.sortArrayFromSelectedOptions(task.subtasks, filteredSelectedSubTask, 'label');
          }
          task.completed = task.subtasks?.every((t: any) => t.completed) ?? true;
        }
        return {...task};
      }

    });
  }

  sortArrayFromSelectedOptions(mainArray: any[], selectedArray: any[], propertyNameForSort: string) {
    if(mainArray.length <= 5) {
      return mainArray;
    }
    mainArray = mainArray.sort((a, b) => a[propertyNameForSort].localeCompare(b[propertyNameForSort]))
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

  openMenu() {
    this.setDefaultValue()
  }

  setFirstSelectedItem(val: any) {
    if(val) {
      return val;
    } else {
      return ''
    }
  }

  setMaxWidth(customSelect: HTMLElement) {
    return this.selectedLabels.length > 1 ? customSelect.offsetWidth - (90 + (this.selectedLabels?.length?.toString()?.split('')?.length*6) + (this.field?.label && this.field?.label?.toString()?.split('')?.length <= 10 ? this.field?.label?.toString()?.split('')?.length*7 : 28)) : customSelect.offsetWidth - 40
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
