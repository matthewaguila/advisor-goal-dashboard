import { Calendar } from 'lucide-react';
import type { DateRangeKey, CustomRange } from '../utils/dateRangeData';

interface Props {
  value: DateRangeKey;
  custom: CustomRange;
  onChange: (range: DateRangeKey) => void;
  onCustomChange: (range: CustomRange) => void;
}

const PRESETS: { key: DateRangeKey; label: string }[] = [
  { key: 'current', label: 'Current' },
  { key: 'last-quarter', label: 'Last Quarter' },
  { key: 'last-year', label: 'Last Year' },
  { key: 'custom', label: 'Custom' },
];

export default function DateRangeFilter({ value, custom, onChange, onCustomChange }: Props) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white shadow-sm">
        {PRESETS.map(({ key, label }, i) => (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={`px-3 py-1.5 text-xs font-medium transition-colors ${
              i < PRESETS.length - 1 ? 'border-r border-gray-200' : ''
            } ${value === key ? 'text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            style={value === key ? { background: '#003366' } : {}}
          >
            {label}
          </button>
        ))}
      </div>

      {value === 'custom' && (
        <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-md px-2.5 py-1 shadow-sm">
          <Calendar size={12} className="text-gray-400 flex-shrink-0" />
          <input
            type="date"
            value={custom.from}
            max={custom.to}
            onChange={(e) => onCustomChange({ ...custom, from: e.target.value })}
            className="text-xs text-gray-700 bg-transparent border-none outline-none w-28"
          />
          <span className="text-xs text-gray-400">–</span>
          <input
            type="date"
            value={custom.to}
            min={custom.from}
            onChange={(e) => onCustomChange({ ...custom, to: e.target.value })}
            className="text-xs text-gray-700 bg-transparent border-none outline-none w-28"
          />
        </div>
      )}
    </div>
  );
}
