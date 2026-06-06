import { AlertTriangle, Info, XCircle, ChevronRight } from 'lucide-react';
import type { CoachingAlert } from '../data/mockData';

interface CoachingAlertProps {
  alert: CoachingAlert;
}

const levelConfig = {
  critical: {
    icon: XCircle,
    bgVar: 'var(--lt-color-comm-critical-bg)',
    borderVar: 'var(--lt-color-comm-critical-fg)',
    iconColorVar: 'var(--lt-color-comm-critical-fg)',
    titleColorVar: 'var(--lt-color-comm-critical-fg)',
    badgeClass: 'lw-badge lw-badge--critical',
    badgeLabel: 'Critical',
  },
  warning: {
    icon: AlertTriangle,
    bgVar: 'var(--lt-color-comm-warning-bg)',
    borderVar: 'var(--lt-color-comm-warning-fg)',
    iconColorVar: 'var(--lt-color-comm-warning-fg)',
    titleColorVar: 'var(--lt-color-comm-warning-fg)',
    badgeClass: 'lw-badge lw-badge--warning',
    badgeLabel: 'Action Needed',
  },
  info: {
    icon: Info,
    bgVar: 'var(--lt-color-comm-info-bg)',
    borderVar: 'var(--lt-color-comm-info-fg)',
    iconColorVar: 'var(--lt-color-comm-info-fg)',
    titleColorVar: 'var(--lt-color-comm-info-fg)',
    badgeClass: 'lw-badge',
    badgeLabel: 'Insight',
  },
};

export default function CoachingAlertCard({ alert }: CoachingAlertProps) {
  const cfg = levelConfig[alert.level];
  const IconComp = cfg.icon;
  return (
    <div style={{
      background: cfg.bgVar,
      border: `1px solid ${cfg.borderVar}`,
      borderRadius: 'var(--lt-border-radius-large)',
      padding: '0.75rem',
      marginBottom: '0.5rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
        <IconComp size={15} style={{ color: cfg.iconColorVar, marginTop: '0.0625rem', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span style={{
              fontSize: 'var(--lt-type-font-size-175)',
              fontWeight: 'var(--lt-type-font-weight-medium)',
              color: cfg.titleColorVar,
            }}>{alert.title}</span>
            <span className={cfg.badgeClass}>{cfg.badgeLabel}</span>
          </div>
          <p style={{ fontSize: 'var(--lt-type-font-size-175)', color: 'var(--lt-color-content-default)', margin: 0, lineHeight: 1.5 }}>{alert.description}</p>
          {alert.action && (
            <button style={{
              marginTop: '0.375rem', display: 'flex', alignItems: 'center', gap: '0.25rem',
              fontSize: 'var(--lt-type-font-size-175)', fontWeight: 'var(--lt-type-font-weight-medium)',
              color: 'var(--lt-color-actionable-enabled)',
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            }}>
              {alert.action} <ChevronRight size={12} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
