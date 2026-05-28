import type { CapitalGainsResponse, HoldingsResponse } from "../types";

const CAPITAL_GAINS_DATA: CapitalGainsResponse = {
  capitalGains: {
    stcg: { profits: 12000, losses: 3000 },
    ltcg: { profits: 45000, losses: 8000 },
  },
};

const HOLDINGS_DATA: HoldingsResponse = {
  holdings: [
    {
      id: 1,
      coin: "Bitcoin",
      symbol: "BTC",
      logo: "₿",
      color: "#F7931A",
      holdings: 0.5432,
      avgBuyPrice: 2800000,
      currentPrice: 3450000,
      stcg: 12000,
      ltcg: 25000,
    },
    {
      id: 2,
      coin: "Ethereum",
      symbol: "ETH",
      logo: "Ξ",
      color: "#627EEA",
      holdings: 3.21,
      avgBuyPrice: 155000,
      currentPrice: 178000,
      stcg: 500,
      ltcg: -1000,
    },
    {
      id: 3,
      coin: "Solana",
      symbol: "SOL",
      logo: "◎",
      color: "#9945FF",
      holdings: 45.0,
      avgBuyPrice: 4200,
      currentPrice: 3800,
      stcg: -8500,
      ltcg: -9200,
    },
    {
      id: 4,
      coin: "Cardano",
      symbol: "ADA",
      logo: "₳",
      color: "#0033AD",
      holdings: 12000,
      avgBuyPrice: 42,
      currentPrice: 38,
      stcg: -2200,
      ltcg: 1800,
    },
    {
      id: 5,
      coin: "Polkadot",
      symbol: "DOT",
      logo: "●",
      color: "#E6007A",
      holdings: 320,
      avgBuyPrice: 780,
      currentPrice: 920,
      stcg: 3200,
      ltcg: 5600,
    },
    {
      id: 6,
      coin: "Avalanche",
      symbol: "AVAX",
      logo: "▲",
      color: "#E84142",
      holdings: 88,
      avgBuyPrice: 2100,
      currentPrice: 1950,
      stcg: -4800,
      ltcg: -2100,
    },
    {
      id: 7,
      coin: "Chainlink",
      symbol: "LINK",
      logo: "⬡",
      color: "#2A5ADA",
      holdings: 500,
      avgBuyPrice: 1200,
      currentPrice: 1450,
      stcg: 6200,
      ltcg: -800,
    },
    {
      id: 8,
      coin: "Uniswap",
      symbol: "UNI",
      logo: "🦄",
      color: "#FF007A",
      holdings: 180,
      avgBuyPrice: 620,
      currentPrice: 580,
      stcg: -1900,
      ltcg: 3400,
    },
  ],
};

export const fetchCapitalGains = (): Promise<CapitalGainsResponse> =>
  new Promise((resolve) =>
    setTimeout(() => resolve(CAPITAL_GAINS_DATA), 900)
  );

export const fetchHoldings = (): Promise<HoldingsResponse> =>
  new Promise((resolve) =>
    setTimeout(() => resolve(HOLDINGS_DATA), 1200)
  );
