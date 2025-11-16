'use client';

import { CorrelationMatrix } from '../types';
import { LightBulbIcon, ShieldCheckIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface InsightsPanelProps {
  correlationMatrix: CorrelationMatrix;
}

export default function InsightsPanel({ correlationMatrix }: InsightsPanelProps) {
  const { assets, matrix } = correlationMatrix;

  // Find highest and lowest correlations (excluding diagonal)
  let highestCorr = { value: -2, pair: ['', ''] };
  let lowestCorr = { value: 2, pair: ['', ''] };

  for (let i = 0; i < assets.length; i++) {
    for (let j = i + 1; j < assets.length; j++) {
      const value = matrix[i][j];
      if (value > highestCorr.value) {
        highestCorr = { value, pair: [assets[i], assets[j]] };
      }
      if (value < lowestCorr.value) {
        lowestCorr = { value, pair: [assets[i], assets[j]] };
      }
    }
  }

  const avgCorrelation =
    matrix.reduce((sum, row, i) => {
      return (
        sum +
        row.reduce((rowSum, val, j) => {
          return i !== j ? rowSum + val : rowSum;
        }, 0)
      );
    }, 0) /
    (assets.length * (assets.length - 1));

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-card">
      <h3 className="text-xl font-semibold mb-4 text-white flex items-center space-x-2">
        <LightBulbIcon className="w-6 h-6 text-yellow-400" />
        <span>Portfolio Insights</span>
      </h3>

      <div className="space-y-4">
        <div className="bg-gray-900 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <ShieldCheckIcon className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-green-400 mb-1">Best Diversification</h4>
              <p className="text-sm text-gray-300">
                <span className="font-mono text-white">
                  {lowestCorr.pair[0].toUpperCase()}
                </span>{' '}
                and{' '}
                <span className="font-mono text-white">
                  {lowestCorr.pair[1].toUpperCase()}
                </span>{' '}
                have the lowest correlation ({lowestCorr.value.toFixed(2)}), making them ideal
                for portfolio diversification.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <ExclamationTriangleIcon className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-yellow-400 mb-1">Highest Correlation</h4>
              <p className="text-sm text-gray-300">
                <span className="font-mono text-white">
                  {highestCorr.pair[0].toUpperCase()}
                </span>{' '}
                and{' '}
                <span className="font-mono text-white">
                  {highestCorr.pair[1].toUpperCase()}
                </span>{' '}
                move together closely ({highestCorr.value.toFixed(2)}). Consider reducing
                exposure to one if seeking diversification.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-4">
          <h4 className="font-semibold text-purple-400 mb-2">Average Correlation</h4>
          <div className="flex items-center space-x-3">
            <div className="flex-1 bg-gray-700 rounded-full h-3">
              <div
                className="bg-purple-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${((avgCorrelation + 1) / 2) * 100}%` }}
              ></div>
            </div>
            <span className="text-lg font-bold text-white">{avgCorrelation.toFixed(2)}</span>
          </div>
          <p className="text-sm text-gray-400 mt-2">
            {avgCorrelation > 0.5
              ? 'Your selected assets are highly correlated. Consider adding uncorrelated assets.'
              : avgCorrelation > 0
              ? 'Moderate correlation detected. Portfolio has reasonable diversification.'
              : 'Low correlation indicates good diversification across selected assets.'}
          </p>
        </div>
      </div>
    </div>
  );
}
