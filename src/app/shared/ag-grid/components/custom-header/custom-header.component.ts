import { Component } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { IHeaderParams } from "ag-grid-community";
import {CommonModule} from "@angular/common";
import {MatTooltipModule} from "@angular/material/tooltip";

@Component({
    selector: 'app-custom-header',
    template: `
      <div (click)="onSortRequested($event)"
           [class.cursor-pointer]="params.enableSorting"
           class="custom-header">
        <span class="text" matTooltip="{{params.tooltipText}}"
              matTooltipPosition="below"
              matTooltipClass="below custom-tooltip-arrow">{{ params.displayName }}</span>
        <ng-container *ngIf="params.enableSorting">
          <div [class]="ascSort">
            <svg width="14px" height="14px" stroke="var(--text)"><use href="#arrow-up"></use></svg>
          </div>
          <div [class]="descSort">
            <svg width="14px" height="14px" stroke="var(--text)"><use href="#arrow-down"></use></svg>
          </div>
        </ng-container>
      </div>
  `,
    styles: [`
    .custom-header {
      display: flex;
      align-items: center;
      width: 100%;
      height: 100%;
    }
    .cursor-pointer {
      cursor: pointer;
    }
    .text {
      align-items: center;
      width: max-content;
      word-wrap: break-word;
      height: 100%;
    }
    .inactive {
      display: none;
    }
    .active {
      display: inline-flex;
      padding-right: 3px;
    }
  `],
    standalone: true,
    imports:[CommonModule , MatTooltipModule]
})
export class CustomHeaderComponent implements IHeaderAngularComp {
  public params: any;

  public ascSort = 'inactive';
  public descSort = 'inactive';
  public noSort = 'inactive';

  agInit(params: any): void {
    this.params = params;

    params.column.addEventListener('sortChanged', this.onSortChanged.bind(this));

    this.onSortChanged();
  }

  onSortChanged() {
    this.ascSort = this.descSort = this.noSort = 'inactive';
    const sort = this.params.column.getSort();
    if (sort === 'asc') {
      this.ascSort = 'active';
    } else if (sort === 'desc') {
      this.descSort = 'active';
    } else {
      this.noSort = 'active';
    }
  }

  onSortRequested(event: any) {
    if(!this.params.enableSorting) {
      return
    }
    const lastSortStatus = this.params.column.getSort();
    if (lastSortStatus === 'asc') {
      this.params.setSort('desc', event.shiftKey);
    } else if (lastSortStatus === 'desc') {
      this.params.setSort(null, event.shiftKey);
    } else {
      this.params.setSort('asc', event.shiftKey);
    }
  }

  refresh(params: IHeaderParams): boolean {
    return false;
  }

}
