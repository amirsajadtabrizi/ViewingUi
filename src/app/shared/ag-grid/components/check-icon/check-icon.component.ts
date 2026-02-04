import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import {ICellRendererParams} from "ag-grid-community";
import {AsyncPipe, CommonModule} from "@angular/common";
import {QueueBlinkDirective} from "@shared/directives/queue-blink.directive";

@Component({
    selector: 'app-check-icon',
    template: `
    <div *ngIf="(isCheck$ | async) == -1; else hasValue"></div>
    <ng-template #hasValue>
      <div *ngIf="params$ | async as param"
           [appQueueBlink]="param.value ? 1 : 0"
           [appQueueBlinkOld]="param.types && param.types.isFlash ? param.data[param.types['oldValuePropertyName']] : undefined"
           [activeBlink]="param.types && param.types.isFlash">

        <div *ngIf="isCheck$ | async; else close">
          <svg stroke="#30CC5A"><use href="#check"></use></svg>
        </div>
        <ng-template #close>
          <div>
            <svg stroke="#DE4A55"><use href="#x"></use></svg>
          </div>
        </ng-template>

      </div>
    </ng-template>
  `,
    styles: [`
    div {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    svg {
      width: 21px;
      height: 21px;
    }
  `],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
      AsyncPipe,
      CommonModule,
      QueueBlinkDirective
    ]
})
export class CheckIconComponent {

  @Input('isCheck') public set isCheck(isCheck: any) {
    this.isCheck$.next(isCheck || -1);
  }

  isCheck$ = new BehaviorSubject(-1);
  params$ = new BehaviorSubject<any>(null);

  agInit(params: ICellRendererParams & any): void {
    this.isCheck$.next(!params || !params.hasOwnProperty('value') ? -1 : params.value);
    this.params$.next(params);
  }

}
