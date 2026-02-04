import { Component } from '@angular/core';

import {ITooltipAngularComp} from "ag-grid-angular";

@Component({
  selector: 'app-tooltip-component',
  template: ` <div class="custom-tooltip">{{this.tooltipContent}}</div>`,
  styles: [`
    :host {
      padding:5px;
      background-color: #fff;
      border: solid 1px #999;
      border-radius: 5px;
      position: absolute;
      pointer-events: none;
      white-space: nowrap;
      transition: opacity .5s;
      box-shadow: 0 0 10px #3c4252aa
    }
    :host.ag-tooltip-hiding {
      opacity: 0;
    }
  `],
  standalone: true
})
export class CustomTooltipComponent implements ITooltipAngularComp {
  private params: any;
  data!: any[];
  color!: string;
  tooltipContent: any;

  agInit(params: any): void {
    this.params = params;
    this.data = params.api.getDisplayedRowAtIndex(params.rowIndex).data;
    this.tooltipContent = this.data[this.params.colDef.tooltipField] || '';
  }
}
