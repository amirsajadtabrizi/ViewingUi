import { Component } from '@angular/core';
import {ITooltipAngularComp} from "ag-grid-angular";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-custom-tag',
  template: `
      <div class="tag-box" [ngStyle]="{'background-color': backgroundColor}">
        <span [ngStyle]="{'color': color}"> {{ tagName }} </span>
      </div>`,
  styles: [`
      .tag-box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 21px;
        padding: 4px 8px;
        border-radius: 8px;
      }
      span {
        font-size: 12px;
        line-height: 21px;
        width: max-content;
      }`
  ],
  standalone: true,
  imports:[CommonModule]
})
export class CustomTagComponent implements ITooltipAngularComp {
  private params: any;
  tagName: string = '';
  backgroundColor!: string;
  color!: string;

  agInit(params: any): void {
    this.params = params;
    this.tagName = params.value;
    this.color = params.types.color.tagColor;
    this.backgroundColor = this.hexToRGBA(this.color, 0.15);
  }

  private hexToRGBA(hex: string, opacity: number): string {
    let r = parseInt(hex.slice(1, 3), 16);
    let g = parseInt(hex.slice(3, 5), 16);
    let b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }
}
