import {
  ApplicationRef,
  Component,
  ComponentFactoryResolver,
  EventEmitter,
  Injector,
  Input,
  Output
} from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {RouterLink} from '@angular/router';

import {IMenu} from '@mainPage/models';
import {ShareDataService} from '@shared/services';

@Component({
  selector: 'app-sub-menu',
  imports: [
    RouterLink
  ],
  template: `
    @if (menu && menu.subMenu && menu.subMenu.length) {
      <div class="sub-menu-dropdown">
        @for (subMenu of menu.subMenu; track subMenu.id) {
          <div (click)="emitActiveTab(subMenu, $event)"
               (mouseenter)="showSubMenu(mainMenu, subMenu, 'enter')"
               class="menu-detail"
               [class.main-link]="subMenu.link && subMenu.link !== ''"
               [class]="setClass(subMenu)">
            @if (subMenu.link && subMenu.link !== '') {
              <a [routerLink]="[subMenu.link]">{{subMenu.title}}</a>
            } @else {
              <span>{{subMenu.title}}</span>
            }

            @if (subMenu.hasOwnProperty('subMenu') && subMenu['subMenu'] && subMenu['subMenu'].length > 0) {
              <svg width="12" height="12" stroke="var(--text)">
                <use xlink:href="#arrow-right-preview"></use>
              </svg>
            }
          </div>
        }
      </div>
    }
  `,
  styles: [`
    .sub-menu-dropdown {
      display: flex;
      flex-direction: column;
      width: 100%;
      min-width: 142px;
    }
    .menu-detail {
      /*width: 100%;*/
      width: max-content;
      min-width: 136px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 38px;
      border-radius: 12px;
      padding: 0 8px;
    }

    .menu-detail a,span {
      text-decoration: none;
      color: var(--text);
      font-size: 12px;
      font-weight: 400;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
    }

    .menu-detail:hover {
      background-color: var(--hover);
    }

    .bg-hover {
      background-color: var(--hover);
    }

    .menu-detail.active > a {
      color: var(--blueNew) !important;
    }

    .menu-detail.active > span {
      color: var(--blueNew) !important;
    }

    .main-link:hover a {
      color: var(--blueNew) !important;
    }

  `],
})
export class SubMenu {
  @Input() menu!: IMenu;
  @Input() mainMenu!: IMenu;
  @Output() activeMenuEmitter = new EventEmitter();

  _subMenu$ = new BehaviorSubject<any>(null);
  subMenu$ = this._subMenu$.asObservable();

  constructor(private resolver: ComponentFactoryResolver,
              private injector: Injector,
              private app: ApplicationRef,
              private shareDataService: ShareDataService) {
  }

  get subMenu() {
    return this._subMenu$.getValue()
  }


  emitActiveTab(menu: IMenu, e: any) {
    if(e && e.stopPropagation) e.stopPropagation();
    this.shareDataService.setData('activeSubmenu', menu);
  }

  closeDropDown() {
    const mainDropDown = document.getElementById(`${this.mainMenu.id}`) as HTMLElement;
    if(mainDropDown) {
      mainDropDown.classList.add('d-none-important')
      setTimeout(() => {
        mainDropDown.classList.remove('d-none-important')
      }, 100)
    }
  }

  showSubMenu(mainMenu: IMenu, menu: IMenu, mode: 'enter' | 'leave') {
    const mainElement = document.getElementById(`${mainMenu.id}`) as HTMLElement;
    if(mainElement && mainElement.children && mainElement.children.length >= menu.level) {
      for (let i = mainElement.children.length;  i >= 0; i--) {
        if(i >= menu.level) {
          if(mainElement.children[i]) {
            mainElement.removeChild(mainElement.children[i]);
          }
        }
      }
    }
    if(this.subMenu && this.subMenu.subMenu.id !== menu.id) {
      this.showSubMenu(this.subMenu.menu, this.subMenu.subMenu, 'leave')
    }
    if(menu.hasOwnProperty('subMenu') && menu['subMenu'] && menu['subMenu'].length > 0) {
      const hasSubmenu = document.getElementById(`${menu.id}`);
      if(mode == 'enter' && mainElement && !hasSubmenu) {
        this._subMenu$.next({menu: mainMenu, subMenu: menu})
        const subMenu = document.createElement("div");
        subMenu.style.width = '150px';
        subMenu.style.padding = '8px 0 8px 4px';
        subMenu.style.borderLeft = '1px solid var(--border)';
        subMenu.id = `${menu.id}`;
        const mainSubmenu = JSON.parse(sessionStorage.getItem('mainSubmenu') || '{}')
        if(mainSubmenu) {
          subMenu.classList.add(`${mainSubmenu.id}`)
        }
        mainElement.appendChild(subMenu)
        let factory = this.resolver.resolveComponentFactory(SubMenu);
        const ref = factory.create(this.injector, [], subMenu);
        ref.instance.menu = menu;
        ref.instance.mainMenu = mainMenu;
        this.app.attachView(ref.hostView);
      }
      if(mode == 'leave' && hasSubmenu && mainElement) {
        hasSubmenu.remove()
      }
    } else {
      return
    }
  }

  setClass(menu: any) {
    const element = document.getElementById(String(menu.id)) as HTMLElement;
    let active = '';
    menu.isActive ? active = 'active' : active = '';
    if(element) {
      return `${menu.id} bg-hover ${active}`
    } else {
      return `${menu.id} ${active}`
    }
  }
}
