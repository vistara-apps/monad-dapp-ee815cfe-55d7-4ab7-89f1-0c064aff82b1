export interface CryptoAsset {
  id: string;
  symbol: string;
  name: string;
  current_price?: number;
  image?: string;
}

export interface PricePoint {
  timestamp: number;
  price: number;
}

export interface CorrelationData {
  asset1: string;
  asset2: string;
  correlation: number;
}

export interface CorrelationMatrix {
  assets: string[];
  matrix: number[][];
}

export interface ChartDataPoint {
  timestamp: number;
  [key: string]: number;
}

export type TimeframeOption = '7d' | '30d' | '90d' | '1y';

export type CorrelationType = 'pearson' | 'spearman';
