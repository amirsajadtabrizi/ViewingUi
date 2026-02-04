import {Component, effect, signal} from '@angular/core';
import {FormGroup, ReactiveFormsModule} from "@angular/forms";
import {catchError, finalize, of} from 'rxjs';
import {MatError, MatFormField, MatInput} from "@angular/material/input";
import {MatAutocomplete, MatAutocompleteTrigger, MatOption} from '@angular/material/autocomplete';
import {CdkFixedSizeVirtualScroll, CdkVirtualForOf, CdkVirtualScrollViewport} from '@angular/cdk/scrolling';

import {FormBase} from '@shared/form';
import {FormService} from '@shared/services';
import {ErrorPageComponent} from '@shared/components';

@Component({
  selector: 'app-autocomplete',
  imports: [
    MatFormField,
    MatInput,
    ReactiveFormsModule,
    MatFormField,
    MatAutocomplete,
    MatOption,
    MatAutocompleteTrigger,
    CdkVirtualScrollViewport,
    CdkVirtualForOf,
    CdkFixedSizeVirtualScroll,
    ErrorPageComponent,
    MatError,
  ],
  templateUrl: './autocomplete.html',
  styleUrl: './autocomplete.scss'
})
export class Autocomplete {
  field!: FormBase;
  form!: FormGroup;

  searchText = signal('');
  options = signal<any[]>([]);
  loading = signal(false);
  error = signal(false);
  page = signal(1);
  hasMore = signal(true);
  dropDownDescriptionField = signal('');
  dropDownValueField = signal('');

  constructor(private formService: FormService) {
    effect(() => {
      const query = this.searchText();
      const currentPage = this.page();

      if(this.field.serviceName && this.field.queryParams && this.field.dropDownDescriptionField && this.field.dropDownValueField) {
        const queryParamsArr = String(this.field.queryParams).split('&');
        let result = queryParamsArr.reduce((acc, item) => {
          const [key, value] = item.split('=');
          acc[key] = value ?? '';
          return acc;
        }, {} as Record<string, string>);
        for (const key in result) {
          if(result[key] === undefined || result[key] === null || result[key] === '') {
            if(query) {
              result[key] = query;
            } else {
              delete result[key];
            }
          }
          if(key == 'page') {
            result[key] = String(currentPage);
          }
        }
        let queryParams = '';
        for (const key in result) {
          if(queryParams == '') {
            queryParams += key + '=' + result[key];
          } else {
            queryParams += '&' + key + '=' + result[key];
          }
        }
        this.dropDownDescriptionField.set(this.field.dropDownDescriptionField);
        this.dropDownValueField.set(this.field.dropDownValueField);
        this.loading.set(true);
        this.error.set(false);
        this.formService.getPagedList(this.field.serviceName, queryParams).pipe(
          catchError(() => {
            this.error.set(true);
            return of([]);
          }),
          finalize(() => this.loading.set(false))
        ).subscribe(res => {
          if (currentPage === 1) {
            if(this.field.value) {
              const selectedOption = res.data.items.find((option: any) => option[this.dropDownValueField()] == this.field.value[this.dropDownValueField()])
              if(selectedOption) {
                this.options.set(res.data.items);
                this.form.get(this.field.key)?.setValue(selectedOption)
              } else {
                res.data.items = [...res.data.items, ...[this.field.value]];
                this.options.set(res.data.items);
                this.form.get(this.field.key)?.setValue(this.field.value)
              }
            } else {
              this.options.set(res.data.items);
            }
          } else {
            this.options.update(prev => [...prev, ...res.data.items]);
          }
          this.hasMore.set(res.data.totalCount > res.data.page*res.data.pageSize);
        });
      }
    });
  }

  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchText.set(value);
    this.page.set(1);
  }

  onScroll(index: number) {
    if (index >= this.options().length - 5 && this.hasMore() && !this.loading()) {
      this.page.update(p => p + 1);
    }
  }

  retry() {
    if(this.field.serviceName && this.field.queryParams) {
      this.error.set(false);
      this.loading.set(true);
      this.formService.getPagedList(this.field.serviceName, this.field.queryParams /*this.searchText(), this.page()*/).pipe(
        catchError(() => {
          this.error.set(true);
          return of([]);
        }),
        finalize(() => this.loading.set(false))
      ).subscribe(res => {
        if (this.page() === 1) {
          this.options.set(res.data.items);
        } else {
          this.options.update(prev => [...prev, ...res.data.items]);
        }
        this.hasMore.set(res.data.totalCount > res.data.page*res.data.pageSize);
      });
    }
  }

  displayFn = (item: any) => {
    if(item) return item[this.dropDownDescriptionField()] || '';
    return;
  };
}
