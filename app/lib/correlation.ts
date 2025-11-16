import { PricePoint, CorrelationMatrix, ChartDataPoint } from '../types';

function mean(values: number[]): number {
  return values.reduce((sum, val) => sum + val, 0) / values.length;
}

function standardDeviation(values: number[]): number {
  const avg = mean(values);
  const squareDiffs = values.map((value) => Math.pow(value - avg, 2));
  return Math.sqrt(mean(squareDiffs));
}

export function calculatePearsonCorrelation(
  x: number[],
  y: number[]
): number {
  if (x.length !== y.length || x.length === 0) return 0;

  const n = x.length;
  const meanX = mean(x);
  const meanY = mean(y);
  const stdX = standardDeviation(x);
  const stdY = standardDeviation(y);

  if (stdX === 0 || stdY === 0) return 0;

  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += ((x[i] - meanX) / stdX) * ((y[i] - meanY) / stdY);
  }

  return sum / n;
}

export function calculateSpearmanCorrelation(
  x: number[],
  y: number[]
): number {
  if (x.length !== y.length || x.length === 0) return 0;

  const rankX = getRanks(x);
  const rankY = getRanks(y);

  return calculatePearsonCorrelation(rankX, rankY);
}

function getRanks(values: number[]): number[] {
  const sorted = values
    .map((value, index) => ({ value, index }))
    .sort((a, b) => a.value - b.value);

  const ranks = new Array(values.length);
  sorted.forEach((item, rank) => {
    ranks[item.index] = rank + 1;
  });

  return ranks;
}

export function alignPriceData(
  priceData: Record<string, PricePoint[]>
): Record<string, number[]> {
  const assetIds = Object.keys(priceData);
  if (assetIds.length === 0) return {};

  // Find common timestamps
  const timestampSets = assetIds.map((id) =>
    new Set(priceData[id].map((p) => p.timestamp))
  );
  
  const commonTimestamps = Array.from(timestampSets[0]).filter((ts) =>
    timestampSets.every((set) => set.has(ts))
  ).sort((a, b) => a - b);

  // Align prices to common timestamps
  const alignedData: Record<string, number[]> = {};
  assetIds.forEach((id) => {
    const priceMap = new Map(
      priceData[id].map((p) => [p.timestamp, p.price])
    );
    alignedData[id] = commonTimestamps.map((ts) => priceMap.get(ts) || 0);
  });

  return alignedData;
}

export function buildCorrelationMatrix(
  assetIds: string[],
  alignedData: Record<string, number[]>,
  correlationType: 'pearson' | 'spearman' = 'pearson'
): CorrelationMatrix {
  const n = assetIds.length;
  const matrix: number[][] = Array(n)
    .fill(0)
    .map(() => Array(n).fill(0));

  const correlationFn =
    correlationType === 'pearson'
      ? calculatePearsonCorrelation
      : calculateSpearmanCorrelation;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j) {
        matrix[i][j] = 1;
      } else {
        const correlation = correlationFn(
          alignedData[assetIds[i]],
          alignedData[assetIds[j]]
        );
        matrix[i][j] = correlation;
      }
    }
  }

  return {
    assets: assetIds,
    matrix,
  };
}

export function prepareChartData(
  priceData: Record<string, PricePoint[]>,
  assetIds: string[]
): ChartDataPoint[] {
  const alignedData = alignPriceData(priceData);
  const assetId = assetIds[0];
  
  if (!alignedData[assetId]) return [];

  const timestamps = priceData[assetId].map((p) => p.timestamp);
  
  return timestamps.map((timestamp, index) => {
    const dataPoint: ChartDataPoint = { timestamp };
    assetIds.forEach((id) => {
      if (alignedData[id] && alignedData[id][index] !== undefined) {
        dataPoint[id] = alignedData[id][index];
      }
    });
    return dataPoint;
  });
}
