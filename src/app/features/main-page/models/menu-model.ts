export interface IMenu {
  isActive: boolean;
  visible: boolean;
  isHeader: boolean;
  title: string;
  link: string;
  icon: string;
  role: number[];
  id: string;
  level: number;
  subMenu?: IMenu[];
}

export const MENU: IMenu[]  = [
  {isActive: false ,visible: true ,isHeader: true, title: 'Study', link: '/study', id: 'menu-study', level: 0, icon: '', role:[1,3,4,5,6,7,8], subMenu: []},
  /*{isActive: false ,visible: true ,isHeader: true, title: 'User management', link: '/users', id: 'menu-user', level: 0, icon: '', role:[1,5], subMenu: []},*/
  {isActive: false ,visible: true ,isHeader: true, title: 'management', id: 'menu-management', link: '', level: 0, icon: '', role:[1,5], subMenu: [
      {isActive: false, visible: true ,isHeader: false, title: 'User management', id: 'menu-user-management', level: 1, link: '/users', icon: '', role:[1,5]},
      {isActive: false, visible: true ,isHeader: false, title: 'Server management', id: 'menu-server-management', level: 1, link: '/servers', icon: '', role:[1,5]},
    ]},

];
