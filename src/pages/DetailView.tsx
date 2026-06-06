import { useNavigate, useParams } from 'react-router-dom';
import { advisorData } from '../data/mockData';
import GoalProgressBar from '../components/GoalProgressBar';
import WidgetCard from '../components/WidgetCard';
import { ChevronLeft, TrendingUp, TrendingDown } from 'lucide-react';

function pct(actual: number, goal: number) {
  return Math.round((actual / goal) * 100);
}

function fmt(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(2)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
  return `$${n}`;
}

function getStatusColor(pctValue: number) {
  if (pctValue >= 95) return 'var(--lt-color-comm-success-fg)';
  if (pctValue >= 80) return 'var(--lt-color-comm-warning-fg)';
  return 'var(--lt-color-comm-critical-fg)';
}

const pageStyle = { padding: '1.5rem' };
const sectionTitleStyle = {
  fontSize: 'var(--lt-type-font-size-225)',
  fontWeight: 'var(--lt-type-font-weight-medium)',
  color: 'var(--lt-color-content-default)',
  margin: 0,
};
const secondaryTextStyle = { color: 'var(--lt-color-content-secondary)' };
const smallSecondaryTextStyle = {
  fontSize: 'var(--lt-type-font-size-150)',
  color: 'var(--lt-color-content-secondary)',
};
const statValueStyle = {
  fontSize: 'var(--lt-type-font-size-300)',
  fontWeight: 600,
  color: 'var(--lt-color-content-default)',
};
const tableHeaderStyle = {
  fontSize: 'var(--lt-type-font-size-150)',
  fontWeight: 'var(--lt-type-font-weight-medium)',
  color: 'var(--lt-color-content-secondary)',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.06em',
};
const avatarTextStyle = {
  fontSize: '0.6875rem',
  fontWeight: 600,
  color: '#fff',
};

export default function DetailView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const advisor = advisorData.find((a) => a.id === id) || advisorData[0];
  const revPct = pct(advisor.revenueActual, advisor.revenueGoal);

  const monthly = [
    { m: 'Jan', v: 26000 }, { m: 'Feb', v: 31000 }, { m: 'Mar', v: 38000 },
    { m: 'Apr', v: 29000 }, { m: 'May', v: 35000 }, { m: 'Jun', v: 32000 },
    { m: 'Jul', v: 28000 }, { m: 'Aug', v: 34200 }, { m: 'Sep', v: 29800 },
    { m: 'Oct', v: 38100 },
  ];

  return (
    <div style={pageStyle}>
      <button onClick={() => navigate('/individual')} className="lw-btn mb-5">
        <ChevronLeft size={15} /> Back to Advisors
      </button>

      <div className="max-w-4xl space-y-5">
        <div className="lw-widget-card" style={{ padding: '1rem' }}>
          <div className="flex items-start gap-5">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: advisor.avatarColor, ...avatarTextStyle }}
            >
              {advisor.initials}
            </div>
            <div className="flex-1">
              <h2 style={sectionTitleStyle}>{advisor.name}</h2>
              <p style={{ ...secondaryTextStyle, margin: '0.125rem 0 0', fontSize: 'var(--lt-type-font-size-175)' }}>
                {advisor.title} · {advisor.team}
              </p>
              <div className="mt-3 flex gap-6">
                <div>
                  <div style={statValueStyle}>{fmt(advisor.revenueActual)}</div>
                  <div style={smallSecondaryTextStyle}>Revenue YTD</div>
                </div>
                <div>
                  <div style={statValueStyle}>{fmt(advisor.revenueGoal)}</div>
                  <div style={smallSecondaryTextStyle}>Annual Goal</div>
                </div>
                <div>
                  <div style={{ ...statValueStyle, color: getStatusColor(revPct) }}>{revPct}%</div>
                  <div style={smallSecondaryTextStyle}>% to Goal</div>
                </div>
                <div>
                  <div style={statValueStyle}>{fmt(advisor.revenueGoal - advisor.revenueActual)}</div>
                  <div style={smallSecondaryTextStyle}>Remaining Gap</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <WidgetCard title="All Goal Metrics — Detailed">
          <div className="grid grid-cols-2 gap-x-8 gap-y-2">
            <GoalProgressBar label="Revenue YTD" actual={fmt(advisor.revenueActual)} goal={fmt(advisor.revenueGoal)} pct={revPct} />
            <GoalProgressBar label="New Households" actual={`${advisor.newHHActual}`} goal={`${advisor.newHHGoal}`} pct={pct(advisor.newHHActual, advisor.newHHGoal)} />
            <GoalProgressBar label="AUM" actual={`$${advisor.aumActual}M`} goal={`$${advisor.aumGoal}M`} pct={pct(advisor.aumActual * 100, advisor.aumGoal * 100)} />
            <GoalProgressBar label="Meetings Kept" actual={`${advisor.meetingsKeptActual}%`} goal={`${advisor.meetingsKeptGoal}%`} pct={pct(advisor.meetingsKeptActual, advisor.meetingsKeptGoal)} />
            <GoalProgressBar label="FYC" actual={`$${(advisor.fycActual / 1000).toFixed(0)}K`} goal={`$${(advisor.fycGoal / 1000).toFixed(0)}K`} pct={pct(advisor.fycActual, advisor.fycGoal)} />
          </div>
        </WidgetCard>

        <WidgetCard title="Monthly Revenue History — 2025 YTD">
          <div className="overflow-x-auto">
            <table className="w-full" style={{ fontSize: 'var(--lt-type-font-size-175)' }}>
              <thead>
                <tr style={{ background: 'var(--lt-color-neutral-1)', borderBottom: '1px solid var(--lt-color-border-subtle)' }}>
                  <th className="text-left px-3 py-2" style={tableHeaderStyle}>Month</th>
                  <th className="text-right px-3 py-2" style={tableHeaderStyle}>Revenue</th>
                  <th className="text-right px-3 py-2" style={tableHeaderStyle}>Monthly Goal</th>
                  <th className="text-right px-3 py-2" style={tableHeaderStyle}>% to Goal</th>
                  <th className="text-right px-3 py-2" style={tableHeaderStyle}>vs Prior Month</th>
                </tr>
              </thead>
              <tbody>
                {monthly.map((row, i) => {
                  const monthlyGoal = advisor.revenueGoal / 12;
                  const p = pct(row.v, monthlyGoal);
                  const prev = i > 0 ? monthly[i - 1].v : null;
                  const diff = prev != null ? row.v - prev : null;
                  const rowBackground = i % 2 === 0 ? 'var(--lt-color-background-default)' : 'var(--lt-color-neutral-1)';
                  return (
                    <tr
                      key={row.m}
                      style={{ background: rowBackground, borderBottom: '1px solid var(--lt-color-neutral-10)' }}
                      onMouseEnter={(event) => {
                        event.currentTarget.style.background = 'var(--lt-color-ultramarine-1)';
                      }}
                      onMouseLeave={(event) => {
                        event.currentTarget.style.background = rowBackground;
                      }}
                    >
                      <td className="px-3 py-2.5" style={{ fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-content-default)' }}>{row.m} 2025</td>
                      <td className="px-3 py-2.5 text-right" style={{ fontWeight: 600, color: 'var(--lt-color-content-default)' }}>{fmt(row.v)}</td>
                      <td className="px-3 py-2.5 text-right" style={secondaryTextStyle}>{fmt(monthlyGoal)}</td>
                      <td className="px-3 py-2.5 text-right" style={{ fontWeight: 600, color: getStatusColor(p) }}>{p}%</td>
                      <td className="px-3 py-2.5 text-right">
                        {diff != null ? (
                          <span
                            className="flex items-center justify-end gap-1"
                            style={{
                              fontSize: 'var(--lt-type-font-size-150)',
                              fontWeight: 600,
                              color: diff > 0 ? 'var(--lt-color-comm-success-fg)' : 'var(--lt-color-comm-critical-fg)',
                            }}
                          >
                            {diff > 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                            {diff > 0 ? '+' : ''}{fmt(diff)}
                          </span>
                        ) : <span style={smallSecondaryTextStyle}>—</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </WidgetCard>
      </div>
    </div>
  );
}
