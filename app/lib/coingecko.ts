import axios from 'axios';
import { CryptoAsset, PricePoint } from '../types';

const COINGECKO_API = 'https://api.coingecko.com/api/v3';

export async function searchAssets(query: string): Promise<CryptoAsset[]> {
  try {
    const response = await axios.get(`${COINGECKO_API}/search`, {
      params: { query },
    });
    
    return response.data.coins.slice(0, 10).map((coin: any) => ({
      id: coin.id,
      symbol: coin.symbol.toUpperCase(),
      name: coin.name,
      image: coin.thumb,
    }));
  } catch (error) {
    console.error('Error searching assets:', error);
    return [];
  }
}

export async function getAssetPrice(assetId: string): Promise<number | null> {
  try {
    const response = await axios.get(`${COINGECKO_API}/simple/price`, {
      params: {
        ids: assetId,
        vs_currencies: 'usd',
      },
    });
    
    return response.data[assetId]?.usd || null;
  } catch (error) {
    console.error('Error fetching asset price:', error);
    return null;
  }
}

export async function getHistoricalPrices(
  assetId: string,
  days: number
): Promise<PricePoint[]> {
  try {
    const response = await axios.get(
      `${COINGECKO_API}/coins/${assetId}/market_chart`,
      {
        params: {
          vs_currency: 'usd',
          days: days,
          interval: days > 90 ? 'daily' : 'hourly',
        },
      }
    );
    
    return response.data.prices.map(([timestamp, price]: [number, number]) => ({
      timestamp,
      price,
    }));
  } catch (error) {
    console.error('Error fetching historical prices:', error);
    return [];
  }
}

export async function getMultipleAssetPrices(
  assetIds: string[]
): Promise<Record<string, number>> {
  try {
    const response = await axios.get(`${COINGECKO_API}/simple/price`, {
      params: {
        ids: assetIds.join(','),
        vs_currencies: 'usd',
      },
    });
    
    const prices: Record<string, number> = {};
    assetIds.forEach((id) => {
      prices[id] = response.data[id]?.usd || 0;
    });
    
    return prices;
  } catch (error) {
    console.error('Error fetching multiple asset prices:', error);
    return {};
  }
}
