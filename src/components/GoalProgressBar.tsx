interface GoalProgressBarProps {
  label: string;
  actual: number | string;
  goal: number | string;
  pct: number;
  unit?: string;
  showValues?: boolean;
}

function getBarModifier(pct: number): string {
  if (pct >= 95) return 'lw-bar-fill--success';
  if (pct >= 80) return 'lw-bar-fill--warning';
  return 'lw-bar-fill--critical';
}

function getTextStyle(pct: number): string {
  if (pct >= 95) return 'var(--lt-color-comm-success-fg)';
  if (pct >= 80) return 'var(--lt-color-comm-warning-fg)';
  return 'var(--lt-color-comm-critical-fg)';
}

export default function GoalProgressBar({ label, actual, goal, pct, unit = '', showValues = true }: GoalProgressBarProps) {
  const clampedPct = Math.min(pct, 100);
  return (
    <div style={{ marginBottom: showValues ? '0.75rem' : 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
        {label && (
          <span style={{ fontSize: 'var(--lt-type-font-size-175)', color: 'var(--lt-color-content-default)', fontWeight: 'var(--lt-type-font-weight-medium)' }}>{label}</span>
        )}
        {showValues && (
          <span style={{ fontSize: 'var(--lt-type-font-size-175)', color: 'var(--lt-color-content-secondary)' }}>
            <span style={{ fontWeight: 600, color: getTextStyle(pct) }}>{actual}{unit}</span>
            <span style={{ color: 'var(--lt-color-border-medium)', margin: '0 0.25rem' }}>/</span>
            <span>{goal}{unit} goal</span>
          </span>
        )}
        <span style={{ fontSize: 'var(--lt-type-font-size-175)', fontWeight: 600, color: getTextStyle(pct), marginLeft: label ? '0.5rem' : 0 }}>
          {pct.toFixed(0)}%
        </span>
      </div>
      <div className="lw-bar-track">
        <div
          className={`lw-bar-fill ${getBarModifier(pct)}`}
          style={{ width: `${clampedPct}%` }}
        />
      </div>
    </div>
  );
}
