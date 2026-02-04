export interface IImagingServiceGrid {
  name: string;
  serviceCategoryId: number;
  serviceCode: number;
  nationalServiceCode: number;
  relativeValue: number;
  privateTariff?: number;
  semiPrivateTariff?: number;
  governmentTariff?: number;
  technical: number;
  professional: number;
  id: number;
  entryDate: string | Date;
  imagingServiceCategory: string;
  imagingServiceCategoryId: number;
  imagingServiceCosts: number;
  lastModifiedDate: string | Date;
}

export interface ICreateImagingService {
  name: string;
  serviceCategoryId: number;
  serviceCode: number;
  nationalServiceCode: number;
  relativeValue: number;
  privateTariff: number;
  semiPrivateTariff: number;
  governmentTariff: number;
  technical: number;
  professional: number;
  id?: number;
}
