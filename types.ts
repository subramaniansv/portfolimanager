
export interface Stock {
  id: string;
  ticker: string;
  buyPrice: number;
  quantity: number;
  datePurchased: string; // YYYY-MM-DD
  conviction: number; // 1-10
  investmentThesis: string;
}

export interface PortfolioStock extends Stock {
  currentPrice: number;
  marketValue: number;
  totalCost: number;
  profitLoss: number;
  profitLossPercent: number;
}

export interface PortfolioSummary {
  totalInvested: number;
  currentValue: number;
  overallGainLoss: number;
  overallGainLossPercent: number;
  averageConviction: number;
}
