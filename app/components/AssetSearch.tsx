'use client';

import { useState, useEffect } from 'react';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { searchAssets } from '../lib/coingecko';
import { CryptoAsset } from '../types';

interface AssetSearchProps {
  selectedAssets: CryptoAsset[];
  onAddAsset: (asset: CryptoAsset) => void;
  onRemoveAsset: (assetId: string) => void;
}

export default function AssetSearch({
  selectedAssets,
  onAddAsset,
  onRemoveAsset,
}: AssetSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CryptoAsset[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const searchTimeout = setTimeout(async () => {
      if (query.length > 1) {
        setIsSearching(true);
        const assets = await searchAssets(query);
        setResults(assets);
        setIsSearching(false);
      } else {
        setResults([]);
      }
    }, 300);

    return () => clearTimeout(searchTimeout);
  }, [query]);

  const handleAddAsset = (asset: CryptoAsset) => {
    if (!selectedAssets.find((a) => a.id === asset.id)) {
      onAddAsset(asset);
      setQuery('');
      setResults([]);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search crypto assets (e.g., Bitcoin, Ethereum)..."
            className="w-full bg-gray-800 text-white pl-12 pr-4 py-3 rounded-lg border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-all"
          />
        </div>

        {results.length > 0 && (
          <div className="absolute z-10 w-full mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-xl max-h-64 overflow-y-auto">
            {results.map((asset) => (
              <button
                key={asset.id}
                onClick={() => handleAddAsset(asset)}
                className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-700 transition-colors text-left"
              >
                {asset.image && (
                  <img src={asset.image} alt={asset.name} className="w-8 h-8 rounded-full" />
                )}
                <div className="flex-1">
                  <p className="font-medium text-white">{asset.name}</p>
                  <p className="text-sm text-gray-400">{asset.symbol}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {isSearching && (
          <div className="absolute z-10 w-full mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-xl p-4 text-center text-gray-400">
            Searching...
          </div>
        )}
      </div>

      {selectedAssets.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedAssets.map((asset) => (
            <div
              key={asset.id}
              className="flex items-center space-x-2 bg-gray-800 px-3 py-2 rounded-lg border border-gray-700"
            >
              {asset.image && (
                <img src={asset.image} alt={asset.name} className="w-5 h-5 rounded-full" />
              )}
              <span className="text-sm font-medium text-white">{asset.symbol}</span>
              <button
                onClick={() => onRemoveAsset(asset.id)}
                className="text-gray-400 hover:text-red-400 transition-colors"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
