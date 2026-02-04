import {ChangeDetectionStrategy, Component, Input, OnInit} from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {ICellRendererParams} from "ag-grid-community";
import {commaSeparate} from "@shared/utilities";
import {AsyncPipe, CommonModule} from "@angular/common";
import {QueueBlinkDirective} from "@shared/directives/queue-blink.directive";

@Component({
  selector: 'app-comma-seperate',
  template: `
    <div dir="ltr"
         *ngIf="params$ | async as param"
         [appQueueBlink]="param.value"
         [appQueueBlinkOld]="param.types && param.types.isFlash ? param.data[param.types['oldValuePropertyName']] : undefined"
         [activeBlink]="param.types && param.types.isFlash"
         [class]="{'text-danger': param.types && param.types.isClass && param.value < 0, 'text-success': param.types && param.types.isClass && param.types.isClassPositive && param.value >= 0}">
      <ng-container *ngIf="param.types && param.types.isPercent; else notPercent">{{percentFormatter(param)}}</ng-container>
      <ng-template #notPercent>{{checkNumber(param)}}</ng-template>
    </div>`,
  styles: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [AsyncPipe, CommonModule, QueueBlinkDirective]
})
export class NumberFormatterComponent {

  @Input('params') public set params(params: ICellRendererParams) {
    this.params$.next(params);
  }

  params$ = new BehaviorSubject<any>(null);

  agInit(params: any) {
    this.params$.next(params);
  }

  checkNumber(param: any): string {
    let value = param.value;
    if (value === null || value === undefined || value === '') {
      return value;
    }
    if (param.hasOwnProperty('types') && param.types.hasOwnProperty('isTrunc') && param.types.isTrunc) {
      value = Math.trunc(value);
    }
    if (value !== undefined && value != null && param.hasOwnProperty('types') && param.types.hasOwnProperty('fixed')) {
      const num = Math.pow(10, +param.types.fixed)
      value = (Math.round(value * num) / num).toFixed(+param.types.fixed);
    }
    if (value < 0) {
      return '(' + this.convertFloat(value) + ')';
    }
    return this.convertFloat(value);
  }

  percentFormatter(param: any): any {
    let data = param.value;
    if (data !== undefined && data != null && param.hasOwnProperty('types') && param.types.hasOwnProperty('isTrunc') && param.types.isTrunc) {
      data = Math.trunc(data);
    }
    if (data !== undefined && data != null && param.hasOwnProperty('types') && param.types.hasOwnProperty('fixed')) {
      const num = Math.pow(10, +param.types.fixed)
      data = (Math.round(data * num) / num).toFixed(+param.types.fixed);
    }
    if (data !== undefined && data != null) {
      if (data == 0) {
        return '0/0%';
      } else {
        let isAbs = false;
        if(data < 0) {
          isAbs = true;
        }
        const result = this.convertFloat(data);
        return !isAbs ? `${result}%` : `-${result}%`;
      }
    } else {
      return '-'
    }
  }


  private convertFloat(data: any): any {
    const value = commaSeparate(Math.abs(data));
    const re = /\./gi;
    return  value.replace(re, '/');
  }

}
