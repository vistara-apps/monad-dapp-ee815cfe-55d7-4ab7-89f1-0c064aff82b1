'use client';

import { useState } from 'react';
import Header from './components/Header';
import AssetSearch from './components/AssetSearch';
import TimeframeSelector from './components/TimeframeSelector';
import CorrelationMatrix from './components/CorrelationMatrix';
import PriceChart from './components/PriceChart';
import InsightsPanel from './components/InsightsPanel';
import { CryptoAsset, TimeframeOption, PricePoint, CorrelationMatrix as CorrelationMatrixType, ChartDataPoint } from './types';
import { getHistoricalPrices } from './lib/coingecko';
import { alignPriceData, buildCorrelationMatrix, prepareChartData } from './lib/correlation';
import { ChartBarIcon } from '@heroicons/react/24/outline';

const timeframeDays: Record<TimeframeOption, number> = {
  '7d': 7,
  '30d': 30,
  '90d': 90,
  '1y': 365,
};

export default function Home() {
  const [selectedAssets, setSelectedAssets] = useState<CryptoAsset[]>([]);
  const [timeframe, setTimeframe] = useState<TimeframeOption>('30d');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [correlationMatrix, setCorrelationMatrix] = useState<CorrelationMatrixType | null>(null);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);

  const handleAddAsset = (asset: CryptoAsset) => {
    setSelectedAssets([...selectedAssets, asset]);
  };

  const handleRemoveAsset = (assetId: string) => {
    setSelectedAssets(selectedAssets.filter((a) => a.id !== assetId));
    setCorrelationMatrix(null);
    setChartData([]);
  };

  const handleAnalyze = async () => {
    if (selectedAssets.length < 2) {
      alert('Please select at least 2 assets to analyze correlations.');
      return;
    }

    setIsAnalyzing(true);

    try {
      // Fetch historical prices for all selected assets
      const priceDataPromises = selectedAssets.map(async (asset) => {
        const prices = await getHistoricalPrices(asset.id, timeframeDays[timeframe]);
        return { assetId: asset.id, prices };
      });

      const priceDataResults = await Promise.all(priceDataPromises);
      const priceData: Record<string, PricePoint[]> = {};
      priceDataResults.forEach(({ assetId, prices }) => {
        priceData[assetId] = prices;
      });

      // Align price data and calculate correlations
      const alignedData = alignPriceData(priceData);
      const assetIds = selectedAssets.map((a) => a.id);
      const matrix = buildCorrelationMatrix(assetIds, alignedData, 'pearson');
      setCorrelationMatrix(matrix);

      // Prepare chart data
      const chartDataPoints = prepareChartData(priceData, assetIds);
      setChartData(chartDataPoints);
    } catch (error) {
      console.error('Error analyzing correlations:', error);
      alert('Failed to analyze correlations. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Uncover Crypto Asset Correlations
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Analyze relationships between crypto assets, visualize correlations, and optimize your portfolio diversification strategy.
          </p>
        </div>

        {/* Analysis Controls */}
        <div className="bg-surface rounded-lg p-6 shadow-card mb-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Select Assets (minimum 2)
              </label>
              <AssetSearch
                selectedAssets={selectedAssets}
                onAddAsset={handleAddAsset}
                onRemoveAsset={handleRemoveAsset}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Timeframe
              </label>
              <TimeframeSelector selected={timeframe} onChange={setTimeframe} />
            </div>

            <button
              onClick={handleAnalyze}
              disabled={selectedAssets.length < 2 || isAnalyzing}
              className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
            >
              <ChartBarIcon className="w-5 h-5" />
              <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Correlations'}</span>
            </button>
          </div>
        </div>

        {/* Results */}
        {correlationMatrix && chartData.length > 0 && (
          <div className="space-y-8">
            <CorrelationMatrix data={correlationMatrix} />
            <PriceChart data={chartData} assetIds={selectedAssets.map((a) => a.id)} />
            <InsightsPanel correlationMatrix={correlationMatrix} />
          </div>
        )}

        {/* Empty State */}
        {!correlationMatrix && !isAnalyzing && (
          <div className="bg-surface rounded-lg p-12 text-center shadow-card">
            <ChartBarIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-300 mb-2">
              No Analysis Yet
            </h3>
            <p className="text-gray-400">
              Select at least 2 crypto assets and click "Analyze Correlations" to get started.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center text-gray-400 text-sm">
            <p>Built on Monad Testnet • Real-time correlation analysis for crypto portfolios</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
