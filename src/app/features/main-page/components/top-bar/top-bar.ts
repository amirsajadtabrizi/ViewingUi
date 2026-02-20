import {ApplicationRef, Component, ComponentFactoryResolver, HostListener, Injector, signal} from '@angular/core';
import {NavigationEnd, Router, RouterLink} from '@angular/router';
import {BehaviorSubject, Subject, takeUntil} from 'rxjs';
import {MatDialog} from '@angular/material/dialog';
import {Overlay} from '@angular/cdk/overlay';

import {AuthService} from '@core/services';
import {IUserInfo} from '@authentication/models';
import {IMenu, MENU} from '@mainPage/models';
import {ShareDataService} from '@shared/services';
import {SubMenu} from '@mainPage/components/sub-menu/sub-menu';
import {RecursiveMenu} from '@mainPage/components/recursive-menu/recursive-menu';
import {MatMenu, MatMenuTrigger} from '@angular/material/menu';
import {ChangePassword} from '@mainPage/components';
import {EnumTools} from '@shared/utilities';

enum RoleEnum {
  Admin = 1,
  User = 2,
  Editor = 3,
  ServerAdmin = 4,
  SuperAdmin = 5,
  Radiologist = 6,
  Typist = 7,
  BlockServerAdmin = 8,
}

@Component({
  selector: 'app-top-bar',
  imports: [
    RouterLink,
    RecursiveMenu
  ],
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.scss'
})
export class TopBar {
  userInfo = signal<IUserInfo | null>(null);

  menus: IMenu[] = [];
  _subMenu$ = new BehaviorSubject<any>(null);
  subMenu$ = this._subMenu$.asObservable();
  showMenu = false;
  innerWidth!: number;

  destroy$: Subject<boolean> = new Subject<boolean>();

  constructor(private authService: AuthService,
              private router: Router,
              private shareDataService: ShareDataService,
              public dialog: MatDialog,
              private overlay: Overlay,
              private resolver: ComponentFactoryResolver,
              private injector: Injector,
              private app: ApplicationRef) {}

  get isUserRole() {
    return this.authService.getUserRole() === 'User';
  }

  ngOnInit() {
    this.onResize();
    this.getUserInfo();
    this.initMenus();
    this.shareDataService.getData('activeSubmenu').data.pipe(takeUntil(this.destroy$)).subscribe((res) => {
      if(res) {
        this.setActiveMenu(res)
      }
    });
    this.router.events.pipe(takeUntil(this.destroy$)).subscribe(val => {
      if (val instanceof NavigationEnd) {
        this.showMenu = false;
        this.specialRoutes(val.urlAfterRedirects)
      }
    });
  }

  getUserInfo() {
    return this.authService.getUserInfo().subscribe({
      next: data => {
        this.userInfo.set(data);
      },
      error: err => {
        this.userInfo.set(null);
      }
    })
  }

  logout() {
    this.authService.logout().subscribe({
      next: data => {
        this.authService.clearTokens();
        this.router.navigate(['/login']);
      }
    });
  }

  private specialRoutes(route: string) {
    if (route.includes('financialReport')) {
      this.setActiveMenu(route)
    } else if(route.includes('fundWatchPrivate') || route.includes('fundCompare')) {
      this.setActiveMenu('/fund/fundWatch')
    } else if(route.includes('fundTypePrivate')) {
      this.setActiveMenu('/fund/fundType')
    } else {
      this.setActiveMenu(route)
    }
  }

  get subMenu() {
    return this._subMenu$.getValue()
  }

  private initMenus() {
    const clonedMenus: IMenu[] = []
    MENU.forEach(val => clonedMenus.push(Object.assign({}, val)));
    const roleString = this.authService.getUserRole() as keyof typeof RoleEnum;
    const role = RoleEnum[roleString];
    clonedMenus.forEach(e=> {
      if (e.visible && e.role.includes(role)) {
        if (e.hasOwnProperty('subMenu') && e.subMenu && e.subMenu.length > 0) {
          const clonedSubMenus: IMenu[] = []
          e.subMenu.forEach(val => clonedSubMenus.push(Object.assign({}, val)));
          e.subMenu = this.createAccessSubMenu(clonedSubMenus, role);
        }
        this.menus.push(e);
      }
    })

    const mainMenu = this.menus.find((item) => item.link == this.router.url)

    if(mainMenu) {
      this.setActiveMenu(mainMenu, true)
    } else  {
      this.specialRoutes(this.router.url)
    }
  }

  createAccessSubMenu(menus: IMenu[], role: number) {
    const subMenu: IMenu[] = [];
    menus.forEach((menu: IMenu) => {
      if (menu.visible && menu.role.includes(role)) {
        subMenu.push(menu)
        if (menu.hasOwnProperty('subMenu') && menu.subMenu && menu.subMenu.length > 0) {
          const clonedSubMenus: IMenu[] = []
          menu.subMenu.forEach(val => clonedSubMenus.push(Object.assign({}, val)));
          menu.subMenu = this.createAccessSubMenu(clonedSubMenus, role)
        }
      }
    })
    return subMenu;
  }

  /*openChangePassword() {
    const dialogRef = this.dialog.open(ChangePasswordComponent, {
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      width: '355px',
      position: {
        top: '183px'
      },
      autoFocus: false,
      disableClose: false
    });

    // close after 20 ms
    dialogRef.afterOpened().subscribe(_ => {
      setTimeout(() => {
        dialogRef.close();
      }, 1800000);
    });
  }*/

  setActiveMenu(activeMenu: any, isMainMenu = false, e?: any) {
    const link = typeof activeMenu == "string" ? activeMenu : activeMenu.link;

    if(e && e.stopPropagation) e.stopPropagation();

    if(isMainMenu) {
      if(link && link !== '') {
        this.router.navigate([activeMenu.link]).then(r => {});
      }
    }

    if(link && link !== '') {
      this.setAllInactive(this.menus);
      const result = this.findParents(link, this.menus)
      if(result && result.length > 0) {
        result.forEach((item: IMenu) => item.isActive = true)
      }
    } else {
      return
    }
  }

  setAllInactive(array: IMenu[]) {
    array.forEach(item => {
      item.isActive = false;
      if (item.subMenu && item.subMenu.length > 0) {
        this.setAllInactive(item.subMenu);
      }
    });
  }

  findParents(childId: any, array: any, parents = []) {
    for (const item of array) {
      if (item.link === childId) {
        item['isActive'] = true;
        return parents;
      }
      if (item.subMenu && item.subMenu.length > 0) {
        // @ts-ignore
        const result: any = this.findParents(childId, item.subMenu, [...parents, item]);
        if (result) {
          return result;
        }
      }
    }
    return null;
  }

  createActiveMenu(menus: IMenu[], link: string) {
    const subMenu: IMenu[] = [];
    menus.forEach((menu: IMenu) => {
      if (menu.hasOwnProperty('subMenu') && menu.subMenu && menu.subMenu.length > 0) {
        menu.subMenu.forEach((item) => {
          if(item.link == link) {
            subMenu.push(item)
            subMenu.push(menu)
          } else {
            if (item.hasOwnProperty('subMenu') && item.subMenu && item.subMenu.length > 0) {
              const clonedSubMenus: IMenu[] = []
              item.subMenu.forEach(val => clonedSubMenus.push(Object.assign({}, val)));
              this.createActiveMenu(clonedSubMenus, link)
            }
          }
        })
      }
    })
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
      sessionStorage.setItem('mainSubmenu', JSON.stringify(menu))
      const hasSubmenu = document.getElementById(`${menu.id}`);
      if(mode == 'enter' && mainElement && !hasSubmenu && mainElement.children.length == 1) {
        this._subMenu$.next({menu: mainMenu, subMenu: menu})
        const subMenu = document.createElement("div");
        subMenu.style.width = '150px';
        subMenu.style.padding = '8px 0 8px 4px';
        subMenu.style.borderLeft = '1px solid var(--border)';
        subMenu.id = `${menu.id}`;
        subMenu.classList.add(`${menu.id}`)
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

  @HostListener('document:mousemove', ['$event'])
  onDocumentClick(event: MouseEvent) {
    let menu: any;
    if(this.subMenu) {
      menu = document.getElementsByClassName(`${this.subMenu.subMenu.id}`)[0] as HTMLElement;
    }

    const target = event.target as HTMLElement;

    this.subMenu$.pipe(takeUntil(this.destroy$)).subscribe((res) => {
      if(res) {
        const mainElement = document.getElementById(`${res.menu.id}`) as HTMLElement;
        if(mainElement) {
          const {
            display
          } = window.getComputedStyle(mainElement, null);
          if(display && display == 'flex') {
            const hoverInDropDown = target.closest(`#${res.menu.id}`) && !target.closest('.menu-detail')
            const hoverInside = target.closest(`#${res.subMenu.id}`) || target.closest(`.${res.subMenu.id}`);
            if (!hoverInside) {
              if(!hoverInDropDown) {
                this.showSubMenu(res.menu, res.subMenu, 'leave')
                if(menu) menu.style.backgroundColor = 'var(--white)';
              }
            } else {
              if(menu) menu.style.backgroundColor = 'var(--hover)';
            }
          }
          if(display && display == 'none') {
            if(mainElement.children.length > 1) {
              if(mainElement.firstChild) {
                mainElement.replaceChildren(mainElement.firstChild);
              }
            }
          }
        }
      } else {

      }
    })

  }

  @HostListener('window:resize')
  onResize() {
    this.innerWidth = window.innerWidth;
  }

  openChangePassword() {
    const dialogRef = this.dialog.open(ChangePassword, {
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      width: '355px',
      position: {
        top: '183px'
      },
      autoFocus: false,
      disableClose: false
    });

    // close after 20 ms
    dialogRef.afterOpened().subscribe(_ => {
      setTimeout(() => {
        dialogRef.close();
      }, 1800000);
    });
  }

  openProfile() {
    this.router.navigate(['/profile']).then(() => {});
  }

  ngOnDestroy() {
    this.dialog.closeAll();
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

}
