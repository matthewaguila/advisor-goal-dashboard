import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import GoalProgressBar from './GoalProgressBar';

interface MetricCardProps {
  title: string;
  actual: string;
  goal: string;
  pct: number;
  trend?: number;
  prefix?: string;
  suffix?: string;
}

function getStatusConfig(pct: number) {
  if (pct >= 95) return {
    badge: 'On Track',
    badgeCls: 'lw-badge lw-badge--success',
  };
  if (pct >= 80) return {
    badge: 'Near Miss',
    badgeCls: 'lw-badge lw-badge--warning',
  };
  return {
    badge: 'Behind',
    badgeCls: 'lw-badge lw-badge--critical',
  };
}

export default function MetricCard({ title, actual, goal, pct, trend, prefix = '', suffix = '' }: MetricCardProps) {
  const { badge, badgeCls } = getStatusConfig(pct);
  const trendColor = trend !== undefined
    ? (trend > 0 ? 'var(--lt-color-comm-success-fg)' : trend < 0 ? 'var(--lt-color-comm-critical-fg)' : 'var(--lt-color-content-secondary)')
    : '';
  return (
    <div className="lw-widget-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{
          fontSize: 'var(--lt-type-font-size-150)',
          fontWeight: 'var(--lt-type-font-weight-medium)',
          color: 'var(--lt-color-content-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
        }}>{title}</span>
        <span className={badgeCls}>{badge}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}>
        <span style={{
          fontSize: 'var(--lt-type-font-size-300)',
          fontWeight: 600,
          color: 'var(--lt-color-content-default)',
          lineHeight: 1.1,
        }}>{prefix}{actual}{suffix}</span>
        {trend !== undefined && (
          <span style={{ display: 'flex', alignItems: 'center', fontSize: 'var(--lt-type-font-size-175)', color: trendColor, marginBottom: '0.125rem' }}>
            {trend > 0
              ? <TrendingUp size={13} style={{ marginRight: '0.125rem' }} />
              : trend < 0
              ? <TrendingDown size={13} style={{ marginRight: '0.125rem' }} />
              : <Minus size={13} style={{ marginRight: '0.125rem' }} />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p style={{ fontSize: 'var(--lt-type-font-size-150)', color: 'var(--lt-color-content-secondary)', margin: 0 }}>
        Goal: {prefix}{goal}{suffix}
      </p>
      <GoalProgressBar label="" actual={`${prefix}${actual}${suffix}`} goal={`${prefix}${goal}${suffix}`} pct={pct} showValues={false} />
    </div>
  );
}
