import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostBinding,
  HostListener,
  inject,
  ViewChild
} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {
  BehaviorSubject,
  Observable,
  of,
  Subject,
  takeUntil
} from "rxjs";
import {CommonModule} from "@angular/common";
import {
  MatAutocompleteModule,
  MatAutocompleteSelectedEvent,
  MatAutocompleteTrigger
} from "@angular/material/autocomplete";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatChipsModule} from "@angular/material/chips";
import {LiveAnnouncer} from "@angular/cdk/a11y";

import {FormBase} from "@shared/form/form-base";
import {EventsService} from "@shared/services";
import {TabFormComponent} from "@shared/form/components/tab/tab-form.component";
import {DisableControlDirective} from "@shared/form/directives";


@Component({
  selector: 'app-combobox',
  templateUrl: './combobox.component.html',
  styleUrls: ['./combobox.component.scss'],
  standalone: true,
  imports: [
    MatFormFieldModule,
    CommonModule,
    MatChipsModule,
    FormsModule,
    MatAutocompleteModule,
    TabFormComponent,
    ReactiveFormsModule,
    DisableControlDirective
  ]
})
export class ComboboxComponent {
  flag$ = new BehaviorSubject(false);
  private _destroyed = new Subject<void>();

  field!: FormBase;
  form!: FormGroup;
  dropDownValueField!: string;
  dropDownDescriptionField!: string;
  inputControl = new FormControl('');
  chipControl = new FormControl(['']);

  private _openInput$ = new BehaviorSubject(false);
  openInput$: Observable<boolean> = this._openInput$.asObservable();

  private _showSearchIcon$ = new BehaviorSubject(true);
  showSearchIcon$: Observable<boolean> = this._showSearchIcon$.asObservable();


  private _optionList$ = new BehaviorSubject<any[]>([]);
  optionList$: Observable<any[]> = this._optionList$.asObservable();
  options$!: Observable<any[]>
  filteredOptions$!: Observable<any[]>;
  selectedOptions: any[] = [];
  searchOption!: string;
  mainData!: any[];

  isFocus = false;

  get openInput() {
    return this._openInput$.getValue();
  }

  get showSearchIcon() {
    return this._showSearchIcon$.getValue();
  }
  get optionList() {
    return this._optionList$.getValue();
  }

  get flag() {
    return this.flag$.getValue();
  }

  @ViewChild('dropDownInput') dropDownInput!: ElementRef;
  @ViewChild('iconButton', {static: false}) iconButton!: ElementRef;
  @ViewChild(MatAutocompleteTrigger) autoComplete!: MatAutocompleteTrigger;

  announcer = inject(LiveAnnouncer);

  @HostBinding('class') get class() {
    if(this.field.gridCssClass == 'd-none') {
      return this.field.gridCssClass
    }
    if(this.field.gridCssClass?.includes('w-262px') || this.field.gridCssClass?.includes('w-503px')) {
      return this.field.gridCssClass
    }
    return
  }

  constructor(private cdRef: ChangeDetectorRef,
              private eventsService: EventsService) {
  }

  ngOnInit() {
    if (this.field) {
      this.dropDownValueField = this.field.dropDownValueField || '';
      this.dropDownDescriptionField = this.field.dropDownDescriptionField || '';
    }

    this.getData();


    //SetSearchBoxAnimationButton
    if (this.field.searchBoxAnimation) {
      setTimeout(() => {
        const element = document.getElementById(this.field.key) as HTMLElement;
        element.children[0].append(this.iconButton.nativeElement)
      }, 0)
    }

    //setValidators
    if (this.field.hasOwnProperty('validators')) {
      if (this.field.validators?.length == 0) {
        return;
      } else {
        this.inputControl.setValidators(this.bindValidations(this.field.validators));
      }
    }


    //FormControlValueChange
    this.form.controls[this.field.key].valueChanges.subscribe((value: any[]) => {
      if(value && value.length && value[0] == '') {
        this.form.controls[this.field.key].setValue(undefined);
        this.isFocus = true;
        return;
      }
      if (!value) {
        this.inputControl.markAsTouched();
        value = []
      }
      if (value && !Array.isArray(value)) {
        value = [value]
      }
      const selectedOptions = this.selectedOptions.map((option) => option[this.dropDownValueField]);

      const selectionFilterValue = selectedOptions.filter((item) => !value.includes(item))
      const valueFilterSelection = value.filter((item) => !selectedOptions.includes(item))
      if(value.length == selectedOptions.length && selectionFilterValue.length == 0 && valueFilterSelection.length == 0) {
        return;
      }

      if(this.selectedOptions.length > 0) {
        this.selectedOptions = [];
        this.optionList.forEach((option) => option.selected = false);
        this.filteredOptions$ = of(this.optionList.slice());
      }

      if(value.length == 0 && !this.field.multiple) {
        this.dropDownInput.nativeElement.value = '';
        this.inputControl.setValue(null);
      }
      value.forEach((val) => {
        this.createSelected(val)
      })


    })
  }

  setActiveTab(activeTab: any) {
    if(activeTab.valueFiltered == 'all') {
      this._optionList$.next([...this.mainData]);
    } else {
      this._optionList$.next([...this.mainData].filter((item) => item[activeTab.propertyNameFiltered] == activeTab.valueFiltered));
    }
    if(this.dropDownInput && this.dropDownInput.nativeElement) {
      this.dropDownInput.nativeElement.focus();
    }
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.setFirstValue();
    }, 0)
    this.cdRef.detectChanges();
  }

  setError(validation: any, chipGrid: any): string {
    if(this.inputControl.touched && (this.inputControl.invalid || this.form.get(this.field.key)?.invalid)) {
      if(!this.field.multiple) {
        chipGrid.errorState = true;
        return validation.message
      } else {
        if(this.selectedOptions.length == 0) {
          chipGrid.errorState = true;
          return validation.message
        } else if(this.form.get(this.field.key)?.hasError('maxLengthDropdownError')) {
          const validationMaxLength = this.field.validators?.find((validator) => validator.name == 'maxLengthDropdownError')
          if(validationMaxLength) {
            chipGrid.errorState = true;
            return validationMaxLength.message
          } else {
            return ''
          }
        } else {
          chipGrid.errorState = false;
          return ''
        }
      }
    } else {
      chipGrid.errorState = false;
      return ''
    }

  }

  private setFirstValue() {
    if (this.field.hasOwnProperty('value')) {
      if (this.field.value && typeof this.field.value === 'string') {
        this.field.value = [this.field.value]
      }

      if (this.field.value && Array.isArray(this.field.value)) {
        if (this.field.value.length > 0) {
          this.field.value.forEach((item) => {
            this.createSelected(item)
          })

        }
        this.setFormField();
      }
    }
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

  search(event: any) {
    const optionDescription = typeof event == 'string' ? event : event.target.value;
    if(this.field.searchBoxAnimation) {
      if (optionDescription !== '' && optionDescription !== null && optionDescription !== undefined) {
        this._showSearchIcon$.next(false)
      } else {
        this._showSearchIcon$.next(true)
      }
    }

    if(!this.field.multiple) {
      if (optionDescription == '') {
        this.form.controls[this.field.key].setValue([]);
      }
      const selectedOption = this.optionList.find((option) => option.selected);
      if(selectedOption && selectedOption[this.dropDownDescriptionField] !== optionDescription) {
        this.remove(selectedOption)
      }
    }

    if(this.searchOption !== optionDescription) {
      if(optionDescription && typeof optionDescription == 'string') {
        this.filteredOptions$ = of(this._filter(optionDescription))
      } else {
        this.setFilteredOptions();
      }
    } else {
      return;
    }
  }

  setFilteredOptions(){
    /*let main = document.getElementsByClassName('main-financial') as HTMLCollection;
    Array.prototype.slice.call(main).forEach((item, index) => {
      if(this.openInput) item.style.overflow = "hidden";
    })*/
    if(this.inputControl && this.inputControl.value && this.field.tabCombobox) {
      this.search(this.inputControl.value)
    } else {
      this.filteredOptions$ = of(this.optionList.slice())
    }
  }

  focusoutmethod(){
    /*let main = document.getElementsByClassName('main-financial') as HTMLCollection;
    Array.prototype.slice.call(main).forEach((item, index) => {
      item.style.overflow = "auto";
    })*/
  }

  getData() {
    if (this.field.list$) {
      this.field.list$.pipe(takeUntil(this._destroyed)).subscribe((data: any) => {
        this._optionList$.next([...new Map(data.map((v: any) => [v[this.dropDownValueField], v])).values()]);
        this.optionList.map((option) => {
          if(!option.hasOwnProperty('select')) {
            option.selected = false
          } else {
            option.selected = option.select
          }
        });
        this.filteredOptions$ = of(this.optionList.slice());
        this.options$ = this.optionList$;
        this.mainData = this.optionList;
      });
    }
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    let results!: any[];
    let filtered: any[] = [];
    this.field.dropDownColumns?.forEach((column, index) => {
      if(column.subTitle && column.subTitle !== '') {
        const subTitle = column.subTitle;
        filtered[index] = this.optionList.filter(e => e[subTitle].toLowerCase().includes(filterValue) || e[column.field].toLowerCase().includes(filterValue));
      } else {
        filtered[index] = this.optionList.filter(e => e[column.field].toLowerCase().includes(filterValue));
      }
    })
    results =  [...new Set(filtered.flat())];
    return results.length ? results : ['موردی یافت نشد.'];

  }

  remove(option: any): void {
    const index = this.selectedOptions.indexOf(option);

    if (index >= 0) {
      if(option.hasOwnProperty('select')) option.select = false
      option.selected = false;
      const findOption = this.optionList.find((item) => item[this.dropDownValueField] == option[this.dropDownValueField])
      if(findOption) findOption.selected = false
      this.selectedOptions.splice(index, 1);

      this.announcer.announce(`Removed ${option}`);
      this.setFormField();

    }
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    if(this.form.controls[this.field.key].disabled) {
      return;
    }

    const value = event.option.value;
    this.createSelected(value);
    this.setFormField();
  }

  private createSelected(value: any) {
    let selectedOption = this.optionList.find((option) => option[this.dropDownValueField] === value);
    if(!selectedOption){
      return;
    }
    selectedOption.selected = true;

    if (this.field.multiple) {

      if (this.selectedOptions.find((option) => option[this.dropDownValueField] == value)) {
        return;
      }
      this.selectedOptions.push(selectedOption);
      this.dropDownInput.nativeElement.value = '';
      this.inputControl.setValue(null);


    } else {

      const selectedList = this.optionList.filter((option) => option.hasOwnProperty('selected') && option[this.dropDownValueField] !== value);
      selectedList.forEach((option) => option.selected = false);

      this.selectedOptions = [];
      this.selectedOptions.push(selectedOption);
      this.dropDownInput.nativeElement.value = selectedOption[this.dropDownDescriptionField];
      this.inputControl.setValue(selectedOption[this.dropDownDescriptionField])


      if (this.field.searchBoxAnimation) {
        this.closeSearchBox()
      }
    }
  }

  mathTrunc(width: number, quantity: number = 1): number {
    return Math.trunc(width / quantity)
  }

  _allowSelection(option: string): { [className: string]: boolean } {
    return {
      'no-data': option === 'موردی یافت نشد.',
    }
  }

  private setFormField() {
    const formValue = this.selectedOptions.map((option) => option[this.dropDownValueField]);
    this.form.controls[this.field.key].setValue(formValue);
  }

  closeDropDown() {
    this.isFocus = true;
    if(this.field.searchBoxAnimation) {
      this.closeSearchBox(false);
      return;
    }
    const findOption = this.optionList.find(option => option[this.dropDownDescriptionField] == this.inputControl.value)
    if ((!findOption || (findOption && !findOption.selected))
      && typeof this.inputControl.value == 'string'
      && this.inputControl.value !== '') {
      this.dropDownInput.nativeElement.value = '';
      this.inputControl.setValue(null);
      if (!this.field.multiple) {
        this.optionList.forEach((option) => option.selected = false);
        this.selectedOptions = [];
        this.setFormField();
      }

    }
  }

  changeSearchBox(element: HTMLElement, e: MouseEvent) {
    e.stopPropagation();
    if (this.showSearchIcon) {
      if (this.openInput) {
        this.closeSearchBox();
      } else {
        this._openInput$.next(true);
        this.eventsService.setData('openSearch', true);
        setTimeout(() => {
          this.dropDownInput.nativeElement.focus();
        }, 600)
      }
    } else {
      this._showSearchIcon$.next(true)
      this.dropDownInput.nativeElement.value = '';
      this.inputControl.setValue(null);
      this.dropDownInput.nativeElement.focus();
    }
  }

  closeSearchBox(closed: boolean = true) {
    this._showSearchIcon$.next(true)
    if (closed) {
      this.autoComplete.closePanel();
    }
    this.dropDownInput.nativeElement.value = '';
    this.inputControl.setValue(null);
    this._openInput$.next(false);
    this.eventsService.setData('openSearch', false)
    this.dropDownInput.nativeElement.blur();
    const element = document.getElementById(this.field.key) as HTMLElement;
    element.classList.remove('mat-focused' )
    element.children[0].classList.remove('mdc-text-field--focused')
  }

  @HostListener('document:click', ['$event'])
  clickout(event: MouseEvent) {
    if (!this.field.searchBoxAnimation) {
      return;
    }
    const target = event.target as HTMLElement;
    const clickedInside = target.closest(`#${this.field.key}`) ||
      target.closest(`#tab${this.field.key}`) ||
      target.closest(`#header${this.field.key}`) ||
      target.closest(`#options${this.field.key}`) ||
      target.closest('.mat-mdc-autocomplete-panel');
    const clickedOption = target.closest(`#option${this.field.key}`)
    if (!clickedInside) {
      this.closeDropDown();
    } else {
      if(clickedOption) {
        this.closeDropDown();
      } else {
        if(this.dropDownInput && this.dropDownInput.nativeElement && this.openInput) {
          this.dropDownInput.nativeElement.focus();
        }
      }
    }
  }

  createId(value: string) {
    return `${value}${this.field.key}`
  }

  ngOnDestroy(): void {
    this._destroyed.next();
    this._destroyed.complete();
  }

  protected readonly FormGroup = FormGroup;
  protected readonly FormControl = FormControl;
}
