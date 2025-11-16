'use client';

import { TimeframeOption } from '../types';

interface TimeframeSelectorProps {
  selected: TimeframeOption;
  onChange: (timeframe: TimeframeOption) => void;
}

const timeframes: { value: TimeframeOption; label: string; days: number }[] = [
  { value: '7d', label: '7 Days', days: 7 },
  { value: '30d', label: '30 Days', days: 30 },
  { value: '90d', label: '90 Days', days: 90 },
  { value: '1y', label: '1 Year', days: 365 },
];

export default function TimeframeSelector({
  selected,
  onChange,
}: TimeframeSelectorProps) {
  return (
    <div className="flex space-x-2">
      {timeframes.map((timeframe) => (
        <button
          key={timeframe.value}
          onClick={() => onChange(timeframe.value)}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            selected === timeframe.value
              ? 'bg-purple-500 text-white shadow-md'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          {timeframe.label}
        </button>
      ))}
    </div>
  );
}
