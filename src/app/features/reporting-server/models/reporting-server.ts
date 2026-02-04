export interface IReportingServer {
  serverPartitionGuid: string;
  startDate: string;
  tariffBasis: TariffBasisEnum;
  id?: string;
}

export interface IReportingServerDto {
  name: string;
  serverPartionGuid: string;
  startDate: string;
  tariffBasis: number;
  reportingServerShares: any;
  users: any;
  doctorsShares: any;
  invoices: any;
  doctorsTaxes: any;
  id: string;
  entryDate: string;
  lastModifiedDate: string;
}

export enum TariffBasisEnum {
  None = 0,
  Private = 1,       // خصوصی
  SemiPrivate = 2,   // نیمه‌خصوصی
  Governmental = 3   // دولتی
}
