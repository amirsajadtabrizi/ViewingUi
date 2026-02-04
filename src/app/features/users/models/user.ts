export interface IUser {
  username: string;
  roleName: string;
  userAppCode: number;
  displayName: string;
  serverPartitionName: any;
  isActive: boolean;
  entryDate: Date;
  id: number;
}

export interface IUserFilter {
  isActive?: boolean | number;
  roleId?: number;
}

export interface IRoleUser {
  id: number;
  value: string;
}

export interface ICreateUser {
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  userAppCode: number;
  reportingServerId: string;
  isActive: boolean;
  downloadlimitationDate?: {
    year: number;
    month: number;
    day: number;
    dayOfWeek?: number };
  systemCode: string;
  mobileNumber: number;
  roleId: number;
  id?: number;
}
