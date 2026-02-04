export class InstrumentInfoDto {
  nationalCode!: string;
  colorCodeIndex!: number;
  priority!: number;
  publisherIsin!: string;
  publisherName!: string;
  instrumentIsin!: string;
  sectorName!: string;
  sectorCode!: string;
  subSectorCode!: string;
  subSectorName!: string;
  fiscalYear!: Date;
  preFiscalYear!: Date;
  publisherSymbol!: string;
  companyName!: string;
  price!: number;
  priceStr!: string;
  dpsRatio!: number;
  societyStatus!: boolean;
  minPricePerEarning!: number;
  lastEps!: number;
  capital!: number;
  closingPriceYd!: number;
  industryCode!: string;
  industryName!: string;
  instrumentState!: string;
  firstPrice!: number;
  closingPriceLastWeek!: number;
  closingPriceLastMonth!: number;
  closingPriceLastThreeMonth!: number;
  closingPriceLastSixMonth!: number;
  closingPriceLastYear!: number;
  closingPriceEndOfLastYear!: number;
  changePrice!: number;
  changeOpenPrice!: number;
  changePettm!: number;
  efficiencyLastWeek!: number;
  efficiencyLastMonth!: number;
  efficiencyLastThreeMonth!: number;
  efficiencyLastSixMonth!: number;
  efficiencyLastYear!: number;
  efficiencyEndOfLastYear!: number;
  smaPerc20!: number;
  smaPerc50!: number;
  smaPerc100!: number;
  minPriceOneYearPercentChange!: number;
  maxPriceOneYearPercentChange!: number;
  profitFiscalPeriodStr!: string;
  profitFiscalYearStr!: string;
  lastFiveYearProfitLossGrowthRate!: number;
  lastYearProfitLossGrowthRate!: number;
  lastQuarterProfitLossGrowthRate!: number;
  salesFiscalPeriodStr!: string;
  salesFiscalYearStr!: string;
  lastFiveYearSalesGrowthRate!: number;
  lastYearSalesGrowthRate!: number;
  lastQuarterSalesGrowthRate!: number;
  netProfitMargin!: number;
  grossMargin!: number;
  profitMarginFiscalPeriodstr!: string;
  priceDevideLastEps!: number;
  logoExist?: boolean;
  marketCode!: string;
  marketName?: string;
  marketValue!: number;
  marketValueStr!: string;

  public getMarketCapital(): number {
    const marketCapital = ((this.price * this.capital) / (1000 * 1000000)) / 10;
    return parseFloat(marketCapital.toFixed(4));
  }
}

export class BaseInformationDto {
  investmentManagers?: string[];
  name!: string;
  nationalCode!: string;
  webSite?: string;
  sEORegisterNo?: string;
  registerNo?: string;
  email?: string;
  sEORegisterDate?: Date;
  registerDate?: Date;
  administrationManager?: String;
  fundTypeCode!: number;
  fundName!: string;
  acceptanceType?: AcceptanceTypeEnum;
  auditor?: string;
  fundGuarantor?: string;
  marketing?: string;
  registrationManager?: string;
  trustee?: string;
  licenseStartDate?: Date;
  licenseEndDate?: Date;
  interestPaymentStatus!: boolean;
  isEtf!: boolean;
  estimatedEarningRate?: number;
  dividendIntervalPeriod?: number;
  activityStartDate!: Date;
  isProfitSharing?: boolean;
  totalNumberOfInvestmentUnits?: number;
  manager!: string;
  tags?: string[];
  tagName!: string[];
  id!: number;
  isSelected!: boolean;
}

export class FundInfoDto extends BaseInformationDto {
  priority?: number;
  typeCodeIndex?: number;
  isMain!: boolean;
  fundTypeName!: string;
  alias!: string;
  unitProfit?: number;
  fundReturn!: ReturnDto;
  assetStructure!: AssetStructureDto;
  valueOfAssets!: ValueOfAssetsDto;
  returnPercent!: number;
  bubblePrice?: number;
}

export class AssetStructureDto {
  className!: string;
  id!: number;
  fundInfoId!: number;
  nationalCode?: string;
  fundTypeCode?: number;
  fundTypeName?: string;
  aUM?: number;
  date!: Date;
  stockAmount!: number;
  stockPercent!: number;
  cashAndDepositAmount!: number;
  cashAndDepositPercent!: number;
  bondAmount!: number;
  bondPercent!: number;
  fundUnitAmount!: number;
  fundUnitPercent!: number;
  ccdAmount!: number;
  ccdPercent!: number;
  otherAssetAmount!: number;
  otherAssetPercent!: number;
  topFiveStockAmount?: number;
  topFiveStockPercent?: number;
}

export class ReturnDto {
  className!: string;
  id!: number;
  fundInfoId!: number;
  nationalCode?: string;
  date!: Date;
  day?: number;
  week?: number;
  month!: number;
  threeMonth!: number;
  sixMonth!: number;
  year!: number;
  threeYear?: number;
  fiveYear?: number;
  tenYear?: number;
  allTime?: number;
}

export class ValueOfAssetsDto {
  className!: string;
  id?: number;
  fundInfoId?: number;
  nationalCode?: string;
  date!: Date | string;
  nav!: number;
  totalUnits?: number;
  investedUnits?: number;
  accumulativeRevokedUnits?: number;
  issuedUnits?: number;
  accumulativeIssuedUnits?: number;
  revokedUnits?: number;
  purchaseNavPerShare?: number;
  sellNavPerShare?: number;
  statisticalNavPerShare?: number;
  navDist?: number;
  fundReserves!: number;
  navDistPercent!: number;
}

export enum AcceptanceTypeEnum {
  Zero = 0,
  Unknown = 255,
  AcceptedInBourse = 6,
  AcceptedInFaraBourse = 1,
  AcceptedInKalaBourse = 4,
  AcceptedInEnergyBourse = 5,
  RegisteredAndNotAccepted = 2,
  NotRegistered = 3
}

export class ActivePublisherDto {
  companyName!: string;
  fiscalYear!: string;
  preFiscalYear!: string;
  fiscalPeriod!: string;
  instrumentIsin!: string;
  name!: string;
  publisherIsin!: string;
  publisherSymbol!: string;
  sectorCode!: string;
  sectorName!: string;
  subSectorCode!: string;
  subSectorName!: string;
  publisherTypeCode!: string;
}
export class PublisherTypeDto {
  code!: string;
  name!: string;
  latinName!: string;
  parentCode!: string;
}


export interface UserConfig {
  userId: number;
  userName: string;
  filters: UserConfigFilters[];
}

export interface UserConfigFilters {
  id: number;
  sectionName: string;
  filterName: string;
  isFavourite: boolean;
  allColumn: string;
  loading?: boolean;
}
