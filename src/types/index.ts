export interface STCGData {
  profits: number;
  losses: number;
}

export interface LTCGData {
  profits: number;
  losses: number;
}

export interface CapitalGains {
  stcg: STCGData;
  ltcg: LTCGData;
}

export interface CapitalGainsResponse {
  capitalGains: CapitalGains;
}

export interface Holding {
  id: number;
  coin: string;
  symbol: string;
  logo: string;
  color: string;
  holdings: number;
  avgBuyPrice: number;
  currentPrice: number;
  stcg: number;
  ltcg: number;
}

export interface HoldingsResponse {
  holdings: Holding[];
}
