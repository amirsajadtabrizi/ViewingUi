export interface IUserPortfolioReq {
  sectionName: number;
  portfolioType: number;
}

export interface IUserPortfolioRes {
  sectionName: number;
  portfolioType: number;
  json: string;
}
