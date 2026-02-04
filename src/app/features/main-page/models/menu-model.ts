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
  {isActive: false ,visible: true ,isHeader: true, title: 'Study', link: '/study', id: 'menu-study', level: 0, icon: '', role:[1,2,3,4,5,6,7,8], subMenu: []},
  /*{isActive: false ,visible: true ,isHeader: true, title: 'User management', link: '/users', id: 'menu-user', level: 0, icon: '', role:[1,5], subMenu: []},*/
  {isActive: false ,visible: true ,isHeader: true, title: 'management', id: 'menu-management', link: '', level: 0, icon: '', role:[1,5], subMenu: [
      {isActive: false, visible: true ,isHeader: false, title: 'User management', id: 'menu-user-management', level: 1, link: '/users', icon: '', role:[1,5]},
      {isActive: false, visible: true ,isHeader: false, title: 'Server management', id: 'menu-server-management', level: 1, link: '/servers', icon: '', role:[1,5]},
    ]},

  {isActive: false, visible: true ,isHeader: true, title: 'Services', id: 'menu-services', level: 0, link: '', icon: '',role: [1,5], subMenu: [
      {isActive: false, visible: true ,isHeader: false, title: 'Imaging service', id: 'menu-imaging-service', level: 1, link: '/imaging-service', icon: 'visibility', role: [1,5]},
      {isActive: false, visible: true ,isHeader: false, title: 'Imaging service category', id: 'menu-imaging-service-category', level: 1, link: '/imaging-service-category', icon: 'people_alt',role: [1,5]},
    ]},
];
