import {Component, ElementRef, HostBinding, Input, ViewChild} from '@angular/core';
import {BehaviorSubject} from "rxjs";

import {IActionButton} from "@shared/action-button/models";
import {AsyncPipe, CommonModule} from "@angular/common";
import {MatTooltipModule} from "@angular/material/tooltip";
import {ICellRendererAngularComp} from 'ag-grid-angular';

@Component({
  selector: 'app-action-button',
  templateUrl: './action-button.component.html',
  styleUrls: ['./action-button.component.scss'],
  imports: [
    AsyncPipe,
    CommonModule,
    MatTooltipModule
  ],
  standalone: true
})
export class ActionButtonComponent implements ICellRendererAngularComp{
  @Input('actions') public set actions(actions: IActionButton[]) {
    // @ts-ignore
    this.actions$.next(actions || []);
  }
  @Input() actionsCssClass!: string;
  actions$ = new BehaviorSubject<IActionButton[]>([]);
  // @ViewChild('icon') icon!: ElementRef;
  defaultIconWidths =  {
    '#add': '16px',
    '#add-group': '16px',
    '#double-chevron': '16px',
    '#double-chevron-right': '16px',
    '#chevron-left': '12px',
    '#chevron-right': '12px',
    '#lock': '20px',
    '#unlock': '20px',
    '#checked-circle': '16px',
    '#double-check': '20px',
    '#print': '22px',
    '#pdf': '24px',
    '#excel': '24px',
    '#pie-chart': '20px',
    '#activity': '16px',
    '#repeat': '16px',
    '#close': '16px',
    '#trash': '16px',
    '#edit': '16px',
    '#download': '16px',
    '#reload': '16px',
    '#eye': '20px',
    '#add-remove-columns': '16px',
    '#persons': '16px',
    '#history': '16px',
    '#info': '16px',
    '#upload': '16px',
    '#copy': '16px',
    '#priority': '16px',
    '#arrow-right': '16px',
    '#check-box-blank': '16px',
    '#check-box-checked': '16px',
    '#attach': '16px',
    '#note': '16px'
  };

  @HostBinding('class') get class() {
    return this.actionsCssClass;
  }

  agInit(params: any): void {
    this.actionsCssClass = params.actionsCssClass;
    params.actions.map((action: IActionButton) => {
      if (action.hasOwnProperty('iconWidth')){
        return
      } else {
        if (action.hasOwnProperty('icon')) {
          // @ts-ignore
          action.iconWidth = this.defaultIconWidths[action.icon];
        }
      }
    })
    this.actions$.next(params.actions || []);
  }

  refresh(): boolean {
    return true;
  }

  public click(event: any, action: any): void {
    //event.stopPropagation();
    if (action.onClick) {
      action.onClick(event);
    }
  }

  public addClass(btn: HTMLElement, specialClass1: string, specialClass2: string, tooltip: any, disabled?: boolean) {
    if (disabled) {
      return;
    }
    btn.children[0].classList.remove(specialClass2);
    btn.children[0].classList.add(specialClass1);
    tooltip.toggle();
  }

  getTooltip(action: any) {
    let tooltip = '';
    if (action.hasOwnProperty('tooltip$')) {
      action.tooltip$?.subscribe((value: any) => {
        tooltip = value
      })
    } else if(action.hasOwnProperty('tooltip')) {
      tooltip = action.tooltip
    }
    return tooltip;
  }
}
