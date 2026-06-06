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
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
      <div className="lw-seg-tabs-rect">
        {PRESETS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={`lw-seg-tab-rect${value === key ? ' lw-seg-tab-rect--active' : ''}`}
          >
            {label}
          </button>
        ))}
      </div>

      {value === 'custom' && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.375rem',
          background: 'var(--lt-color-background-default)',
          border: '1px solid var(--lt-color-border-subtle)',
          borderRadius: 'var(--lt-border-radius-medium)',
          padding: '0.25rem 0.75rem',
          boxShadow: 'var(--lt-box-shadow-100)',
        }}>
          <Calendar size={12} style={{ color: 'var(--lt-color-content-secondary)', flexShrink: 0 }} />
          <input
            type="date"
            value={custom.from}
            max={custom.to}
            onChange={(e) => onCustomChange({ ...custom, from: e.target.value })}
            style={{ fontSize: 'var(--lt-type-font-size-150)', color: 'var(--lt-color-content-default)', background: 'transparent', border: 'none', outline: 'none', width: '7rem' }}
          />
          <span style={{ fontSize: 'var(--lt-type-font-size-150)', color: 'var(--lt-color-content-secondary)' }}>–</span>
          <input
            type="date"
            value={custom.to}
            min={custom.from}
            onChange={(e) => onCustomChange({ ...custom, to: e.target.value })}
            style={{ fontSize: 'var(--lt-type-font-size-150)', color: 'var(--lt-color-content-default)', background: 'transparent', border: 'none', outline: 'none', width: '7rem' }}
          />
        </div>
      )}
    </div>
  );
}
