import { Component } from '@angular/core';

import {ITooltipAngularComp} from "ag-grid-angular";

@Component({
    selector: 'app-header-cell-tooltip-component',
    template: ` <div [class]="customStyle">{{this.tooltipContent}}</div>`,
    styles: [`
    .cell-tooltip-style {
      border-radius: 10px;
      padding: 12px;
      max-width: 292px;
      background-color: var(--white);
      pointer-events: none;
      box-shadow: 0px 2px 6px 0px #00000033;
    }
    .text-align-justify {
      text-align: justify;
    }
    .width-max-content {
      width: max-content;
      margin-right: 5px;
    }
    .header-tooltip-style {
      padding: 0px 5px 0px 5px;
      border-radius: 3px;
      box-shadow: 0px 2px 6px 0px #00000033;
      color: #FFFFFF;
      background-color: var(--tooltip);
    }

    .header-tooltip-style::after {
      content: '';
      position: absolute;
      bottom: 100%; /* Position the arrow above the tooltip */
      left: 50%; /* Start the arrow in the middle of the tooltip */
      margin-left: -5px; /* Center the arrow */
      border-width: 5px;
      border-style: solid;
      border-color: transparent transparent #2a2e39 transparent; /* Arrow color */
    }`],
    standalone: true
})
export class CustomHeaderCellTooltipComponent implements ITooltipAngularComp {
  private params: any;
  data!: any[];
  tooltipContent: any;
  customStyle = 'cell-tooltip-style';

  agInit(params: any): void {
    this.params = params;
    if (params.location == 'header') {
      this.tooltipContent = params.colDef.headerTooltip;
      this.customStyle = 'header-tooltip-style';
    } else {
      if(params.hasOwnProperty('tooltipContext')) {
        this.tooltipContent = params.tooltipContext
        this.customStyle = 'cell-tooltip-style width-max-content';
      } else {
        //this.data = params.api.getDisplayedRowAtIndex(params.rowIndex).data;
        //this.tooltipContent = this.data[params.colDef.field] || '';
        this.tooltipContent = params.value;
        this.customStyle = 'cell-tooltip-style text-align-justify';
      }
    }
  }
}
