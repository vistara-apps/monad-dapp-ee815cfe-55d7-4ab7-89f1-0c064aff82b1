'use client';

import { CorrelationMatrix as CorrelationMatrixType } from '../types';

interface CorrelationMatrixProps {
  data: CorrelationMatrixType;
}

function getCorrelationColor(value: number): string {
  if (value >= 0.7) return 'bg-green-500';
  if (value >= 0.3) return 'bg-green-600';
  if (value >= -0.3) return 'bg-gray-600';
  if (value >= -0.7) return 'bg-red-600';
  return 'bg-red-500';
}

function getCorrelationLabel(value: number): string {
  if (value >= 0.7) return 'Strong Positive';
  if (value >= 0.3) return 'Moderate Positive';
  if (value >= -0.3) return 'Weak';
  if (value >= -0.7) return 'Moderate Negative';
  return 'Strong Negative';
}

export default function CorrelationMatrix({ data }: CorrelationMatrixProps) {
  const { assets, matrix } = data;

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-card">
      <h3 className="text-xl font-semibold mb-4 text-white">Correlation Matrix</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-2 text-left text-sm font-medium text-gray-400"></th>
              {assets.map((asset) => (
                <th
                  key={asset}
                  className="p-2 text-center text-sm font-medium text-gray-400 uppercase"
                >
                  {asset}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {assets.map((asset1, i) => (
              <tr key={asset1}>
                <td className="p-2 text-sm font-medium text-gray-400 uppercase">
                  {asset1}
                </td>
                {assets.map((asset2, j) => {
                  const value = matrix[i][j];
                  return (
                    <td key={asset2} className="p-1">
                      <div
                        className={`${getCorrelationColor(
                          value
                        )} rounded p-2 text-center transition-all hover:scale-105 cursor-pointer group relative`}
                      >
                        <span className="text-sm font-bold text-white">
                          {value.toFixed(2)}
                        </span>
                        <div className="absolute hidden group-hover:block bg-gray-900 text-white text-xs rounded px-2 py-1 -top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap z-10">
                          {getCorrelationLabel(value)}
                        </div>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex items-center justify-center space-x-6 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="text-gray-300">Strong Positive (≥0.7)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-gray-600 rounded"></div>
          <span className="text-gray-300">Weak (-0.3 to 0.3)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-gray-300">Strong Negative (≤-0.7)</span>
        </div>
      </div>
    </div>
  );
}
