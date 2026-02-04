import {Component, Input} from '@angular/core';
import {RouterLink} from '@angular/router';

import {IMenu} from '@mainPage/models';

@Component({
  selector: 'app-recursive-menu',
  imports: [
    RouterLink
  ],
  template: `
    <ul class="menu-tree">
      @for (item of items; track item.id) {
        <li [class.active]="item.isActive">
          <div class="menu-item" (click)="toggle(item)">
            @if (item.link) {
              <a [routerLink]="item.link">{{ item.title }}</a>
            }
            @if (!item.link) {
              <span>{{ item.title }}</span>
            }

            @if (item.subMenu?.length) {
              <svg width="12" height="12" stroke="var(--text)">
                <use [attr.xlink:href]="item.isActive ? '#arrow-up' : '#arrow-down'"></use>
              </svg>
            }

          </div>


          @if (item.subMenu && item.subMenu.length && item.isActive) {
            <app-recursive-menu
              [items]="item.subMenu">
            </app-recursive-menu>
          }

        </li>
      }
    </ul>
  `,
  styleUrl: './recursive-menu.scss'
})
export class RecursiveMenu {
  @Input() items: IMenu[] = [];

  toggle(item: IMenu) {
    item.isActive = !item.isActive;
  }
}
