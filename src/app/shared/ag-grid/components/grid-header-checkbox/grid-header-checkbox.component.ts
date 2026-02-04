import { Component } from '@angular/core';
import {IHeaderParams} from "ag-grid-community";
import {IHeaderAngularComp} from "ag-grid-angular";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-grid-header-checkbox',
  template: `
    <div class="custom-checkbox">
      <input #input type="checkbox" id="selectAll" (change)="onCheckboxChange(input)" [(ngModel)]="isSelect" [indeterminate]="isIndeterminate">
      <label for="selectAll" [class.indeterminate]="isIndeterminate">
        <span>انتخاب همه</span>
      </label>
    </div>`,
  standalone: true,
  imports: [FormsModule]
})
export class GridHeaderCheckboxComponent implements IHeaderAngularComp {

  params: any;
  isSelect!: boolean;
  isIndeterminate = false;
  agInit(params: IHeaderParams): void {
    this.params = params;
    this.setSelectionChangedEventListener();
    this.setPaginationChangedEventListener();
  }

  onCheckboxChange(element: any): void {
    if(this.isSelect && this.isIndeterminate){
      this.isSelect = false
      this.isIndeterminate = false
      element.checked = false
    }
    if (this.isSelect) {
      this.params.api.forEachNode((node: any) => {
        node.setSelected(true);
      });
    } else {
      this.params.api.deselectAll();
    }
  }
  setSelectionChangedEventListener(): void {
    this.params?.api?.addEventListener('selectionChanged', () => {
      if(!this.params.api.isDestroyed()) {
        const paginationPageSize = this.params?.api?.getDisplayedRowCount() > this.params?.api?.paginationGetPageSize() ? this.params?.api?.paginationGetPageSize() : this.params?.api?.getDisplayedRowCount();
        const selectedNodeCount = this.params?.api?.getSelectedRows()?.length;
        if (selectedNodeCount === 0) {
          this.isSelect = false;
          this.isIndeterminate = false;
        } else if (paginationPageSize === selectedNodeCount) {
          this.isSelect = true;
          this.isIndeterminate = false;
        } else if (selectedNodeCount > 0 && paginationPageSize !== selectedNodeCount) {
          this.isSelect = false;
          this.isIndeterminate = true;
        }
      }
    });
  }
  setPaginationChangedEventListener(): void {
    this.params.api.addEventListener('paginationChanged', () => {
      this.params.api.deselectAll();
    });
  }
  refresh(params: IHeaderParams): boolean { return true; }
}
