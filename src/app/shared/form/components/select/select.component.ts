import {Component, HostBinding} from '@angular/core';
import {FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {FormBase} from "@shared/form/form-base";
import {BehaviorSubject, Subject, takeUntil} from "rxjs";
import {CommonModule} from "@angular/common";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatSelectModule} from "@angular/material/select";
import {MatInputModule} from "@angular/material/input";
import {AutocompleteOffDirective} from "@shared/form/directives/autocomplete-off.directive";


@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatSelectModule,
    FormsModule,
    MatInputModule,
    AutocompleteOffDirective,
    ReactiveFormsModule
  ]
})
export class SelectComponent {
  field!: FormBase;
  form!: FormGroup;
  optionList$ = new BehaviorSubject<any[]>([]);
  private _destroyed = new Subject<boolean>();
  selectedValueNotFound!: string | null;

  @HostBinding('class') get class() {
    if(this.field.gridCssClass == 'd-none') {
      return this.field.gridCssClass
    }
    return
  }

  ngOnInit() {
    this.getData();
    if(this.field.defaultValue){
      this.field.defaultValue.pipe(takeUntil(this._destroyed)).subscribe((defaultValue) => {
        this.selectedValueNotFound = defaultValue;
      })
    }

  }

  onSelectionChange(value: any, selector: any) {
    selector.close()
  }

  getData(): void {
    if (this.field.list$) {
      this.field.list$.pipe(takeUntil(this._destroyed)).subscribe((data: any) => {
        data.map((item: any) => !item.hasOwnProperty('disabled') ? item.disabled = false : item)
        this.optionList$.next(data);
      });
    } else if (this.field.list) {
      this.field.list.map((item) => !item.hasOwnProperty('disabled') ? item.disabled = false : item)
      // @ts-ignore
      this.optionList$.next(this.field.list);
    }
  }

  ngOnDestroy() {
    this._destroyed.next(true);
    this._destroyed.complete();
  }
}
