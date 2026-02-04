import {Component, EventEmitter, HostListener, Input, Output} from '@angular/core';
import {FormControl, ReactiveFormsModule} from "@angular/forms";
import {map, Observable, of, startWith} from "rxjs";
import {IAddRemoveColumn} from "@shared/ag-grid/models/add-remove-column";
import {MatTooltipModule} from "@angular/material/tooltip";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {AsyncPipe, CommonModule} from "@angular/common";

@Component({
    selector: 'app-add-remove-columns',
    templateUrl: './add-remove-columns.component.html',
    styleUrls: ['./add-remove-columns.component.scss'],
    standalone: true,
    imports:[
      MatTooltipModule,
      MatFormFieldModule,
      MatInputModule,
      ReactiveFormsModule,
      AsyncPipe,
      CommonModule
    ]
})
export class AddRemoveColumnsComponent {

  searchFormControl = new FormControl('');
  @Input() columns!: IAddRemoveColumn[];
  @Input() sessionKey!: string;
  @Output() addRemoveColumnEmitter: EventEmitter<IAddRemoveColumn> = new EventEmitter<IAddRemoveColumn>();
  filteredColumns!: Observable<IAddRemoveColumn[]>;
  showDropDown = false;

  ngOnInit() {
    this.filteredColumns = of(this.columns)
    this.filteredColumns = this.searchFormControl.valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value || '')),
    );
  }

  private _filter(value: string): IAddRemoveColumn[] {
    const filterValue = value.toLowerCase();

    return this.columns.filter(column => column.title.toLowerCase().includes(filterValue));
  }

  onChangeSelect(option: any) {
    if(option.isDisabled) {
      return
    }
    option.isSelected = !option.isSelected;
    this.addRemoveColumnEmitter.emit(option);
  }

  @HostListener('document:click', ['$event'])
  clickout(event: any) {
    const element = document.getElementById('add-remove-columns') as HTMLElement;
    if (!element.contains(event.target)) {
      if(this.showDropDown) {
        this.showDropDown = false;
        this.updateSessionStorage();
      }
    }
  }

  toggleMenu() {
    this.showDropDown = !this.showDropDown;
    if (!this.showDropDown) {
      this.updateSessionStorage();
    }
  }

  private updateSessionStorage() {
    sessionStorage.setItem(this.sessionKey, JSON.stringify(this.columns))
  }

}
