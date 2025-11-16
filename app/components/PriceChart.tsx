'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { format } from 'date-fns';
import { ChartDataPoint } from '../types';

interface PriceChartProps {
  data: ChartDataPoint[];
  assetIds: string[];
}

const colors = [
  '#a855f7', // purple-500
  '#3b82f6', // blue-500
  '#10b981', // green-500
  '#f59e0b', // amber-500
  '#ef4444', // red-500
  '#ec4899', // pink-500
];

export default function PriceChart({ data, assetIds }: PriceChartProps) {
  const formatXAxis = (timestamp: number) => {
    return format(new Date(timestamp), 'MMM dd');
  };

  const formatTooltip = (value: number) => {
    return `$${value.toFixed(2)}`;
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-card">
      <h3 className="text-xl font-semibold mb-4 text-white">Price History</h3>
      
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="timestamp"
            tickFormatter={formatXAxis}
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `$${value.toFixed(0)}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#fff',
            }}
            formatter={formatTooltip}
            labelFormatter={(timestamp) =>
              format(new Date(timestamp as number), 'MMM dd, yyyy HH:mm')
            }
          />
          <Legend
            wrapperStyle={{ color: '#fff' }}
            iconType="line"
          />
          {assetIds.map((assetId, index) => (
            <Line
              key={assetId}
              type="monotone"
              dataKey={assetId}
              stroke={colors[index % colors.length]}
              strokeWidth={2}
              dot={false}
              name={assetId.toUpperCase()}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
