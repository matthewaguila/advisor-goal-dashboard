import { ChevronsUpDown } from 'lucide-react';
import type { TeamRow } from '../data/mockData';

interface PerformanceTableProps {
  teams: TeamRow[];
  onSelect?: (id: string) => void;
}

function fmt(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(2)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
  return `$${n}`;
}

function pct(actual: number, goal: number) {
  return Math.round((actual / goal) * 100);
}

function StatusBadge({ status }: { status: TeamRow['status'] }) {
  const badgeClass = {
    'on-track': 'lw-badge lw-badge--success',
    'behind': 'lw-badge lw-badge--critical',
    'near-miss': 'lw-badge lw-badge--warning',
  }[status];
  const label = { 'on-track': 'On Track', behind: 'Behind', 'near-miss': 'Near Miss' }[status];
  return <span className={badgeClass}>{label}</span>;
}

function PctCell({ actual, goal }: { actual: number; goal: number }) {
  const p = pct(actual, goal);
  const color = p >= 95 ? 'var(--lt-color-comm-success-fg)' : p >= 80 ? 'var(--lt-color-comm-warning-fg)' : 'var(--lt-color-comm-critical-fg)';
  return <span style={{ fontWeight: 600, color }}>{p}%</span>;
}

export default function PerformanceTable({ teams, onSelect }: PerformanceTableProps) {
  const thStyle: React.CSSProperties = {
    padding: '0.5rem 1rem',
    fontSize: 'var(--lt-type-font-size-150)',
    fontWeight: 'var(--lt-type-font-weight-medium)' as unknown as number,
    color: 'var(--lt-color-content-secondary)',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.06em',
    background: 'var(--lt-color-neutral-1)',
    borderBottom: '1px solid var(--lt-color-border-subtle)',
  };
  return (
    <div className="lw-widget-card" style={{ overflow: 'hidden' }}>
      <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--lt-color-border-subtle)' }}>
        <h3 style={{ margin: 0, fontSize: 'var(--lt-type-font-size-175)', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-content-default)' }}>Team Performance</h3>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--lt-type-font-size-175)' }}>
          <thead>
            <tr>
              <th style={{ ...thStyle, textAlign: 'left' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>Team <ChevronsUpDown size={12} /></span>
              </th>
              <th style={{ ...thStyle, textAlign: 'right' }}>
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.25rem' }}>Advisors <ChevronsUpDown size={12} /></span>
              </th>
              <th style={{ ...thStyle, textAlign: 'right' }}>
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.25rem' }}>Revenue YTD <ChevronsUpDown size={12} /></span>
              </th>
              {['Rev %', 'New HH', 'AUM', 'FYC', 'Status'].map(h => (
                <th key={h} style={{ ...thStyle, textAlign: h === 'Status' ? 'center' : 'right' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {teams.map((team, i) => (
              <tr
                key={team.id}
                style={{
                  borderBottom: '1px solid var(--lt-color-border-subtle)',
                  background: i % 2 === 0 ? 'var(--lt-color-background-default)' : 'var(--lt-color-neutral-1)',
                  cursor: 'pointer',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--lt-color-ultramarine-1)')}
                onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? 'var(--lt-color-background-default)' : 'var(--lt-color-neutral-1)')}
                onClick={() => onSelect?.(team.id)}
              >
                <td style={{ padding: '0.75rem 1rem', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-actionable-enabled)' }}>{team.name}</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right', color: 'var(--lt-color-content-secondary)' }}>{team.advisorCount}</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right', fontWeight: 600, color: 'var(--lt-color-content-default)' }}>{fmt(team.revenueActual)}</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}><PctCell actual={team.revenueActual} goal={team.revenueGoal} /></td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                  <span style={{ color: 'var(--lt-color-content-default)' }}>{team.newHHActual}</span>
                  <span style={{ color: 'var(--lt-color-content-secondary)', fontSize: 'var(--lt-type-font-size-150)', marginLeft: '0.25rem' }}>/ {team.newHHGoal}</span>
                </td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                  <span style={{ color: 'var(--lt-color-content-default)' }}>${team.aumActual}M</span>
                  <span style={{ color: 'var(--lt-color-content-secondary)', fontSize: 'var(--lt-type-font-size-150)', marginLeft: '0.25rem' }}>/ ${team.aumGoal}M</span>
                </td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                  <span style={{ color: 'var(--lt-color-content-default)' }}>${(team.fycActual / 1000).toFixed(0)}K</span>
                  <span style={{ color: 'var(--lt-color-content-secondary)', fontSize: 'var(--lt-type-font-size-150)', marginLeft: '0.25rem' }}>/ ${(team.fycGoal / 1000).toFixed(0)}K</span>
                </td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}><StatusBadge status={team.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export { StatusBadge };
