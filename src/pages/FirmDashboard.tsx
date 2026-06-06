import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import MetricCard from '../components/MetricCard';
import RevenueChart from '../components/RevenueChart';
import CoachingAlertCard from '../components/CoachingAlert';
import GoalProgressBar from '../components/GoalProgressBar';
import { StatusBadge } from '../components/PerformanceTable';
import GoalStructureModal from '../components/GoalStructureModal';
import DateRangeFilter from '../components/DateRangeFilter';
import WidgetCard from '../components/WidgetCard';
import { getRangeData } from '../utils/dateRangeData';
import type { DateRangeKey, CustomRange } from '../utils/dateRangeData';
import {
  firmKPIs,
  firmCoachingAlerts,
  firmInsights,
  northTeamKPIs,
} from '../data/mockData';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { ChevronsUpDown, Settings, X } from 'lucide-react';

function fmt(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return `${n}`;
}

function fmtShort(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
  return `$${n}`;
}

function pct(actual: number, goal: number) {
  return Math.round((actual / goal) * 100);
}

export default function FirmDashboard() {
  const navigate = useNavigate();
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [dateRange, setDateRange] = useState<DateRangeKey>('current');
  const [customRange, setCustomRange] = useState<CustomRange>({ from: '2025-01-01', to: '2025-10-31' });

  const { revenueData, advisors, revenueBar, subtitle } = useMemo(
    () => getRangeData(dateRange, customRange),
    [dateRange, customRange],
  );

  return (
    <div style={{ padding: '1.5rem' }}>
      {showGoalModal && <GoalStructureModal onClose={() => setShowGoalModal(false)} />}

      {/* ── Welcome / Dismissible Instruction banner ── */}
      {showBanner && (
        <div className="lw-welcome-banner">
          <button
            onClick={() => setShowBanner(false)}
            style={{
              position: 'absolute', top: '0.75rem', right: '0.875rem',
              background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer',
              color: '#fff', borderRadius: 'var(--lt-border-radius-medium)',
              width: '1.5rem', height: '1.5rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.15s',
            }}
            title="Dismiss"
          >
            <X size={13} />
          </button>
          <h2 style={{ margin: '0 0 0.375rem', fontSize: 'var(--lt-type-font-size-300)', fontWeight: 'var(--lt-type-font-weight-medium)', lineHeight: 1.2 }}>
            Welcome!
          </h2>
          <p style={{ margin: '0 0 0.75rem', fontSize: 'var(--lt-type-font-size-175)', opacity: 0.85, maxWidth: '40rem', lineHeight: 1.5 }}>
            Discover your new Goal Tracking Dashboard. Monitor advisor performance, track goals, and identify coaching opportunities across your firm.
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button className="lw-btn" style={{ borderColor: 'rgba(255,255,255,0.5)', color: '#fff', background: 'rgba(255,255,255,0.1)' }}>
              Learn More
            </button>
            <button className="lw-btn" style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'rgba(255,255,255,0.7)', background: 'transparent' }}
              onClick={() => setShowBanner(false)}>
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Page section header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 'var(--lt-type-font-size-225)', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-content-default)', lineHeight: 1.2 }}>
            Goal Tracking
          </h2>
          <p style={{ margin: '0.125rem 0 0', fontSize: 'var(--lt-type-font-size-175)', color: 'var(--lt-color-content-secondary)' }}>
            YTD Performance · January – October 2025
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={() => setShowGoalModal(true)}
            className="lw-btn"
          >
            <Settings size={14} />
            Goal Settings
          </button>
          <div className="lw-seg-tabs-rect">
            {(['Firm', 'Individual'] as const).map((t) => (
              <button
                key={t}
                onClick={() => { if (t === 'Individual') navigate('/individual'); }}
                className={`lw-seg-tab-rect${t === 'Firm' ? ' lw-seg-tab-rect--active' : ''}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-4 gap-4 mb-5">
        <MetricCard
          title="Total Revenue YTD"
          actual={`$${fmt(firmKPIs.revenueActual)}`}
          goal={`$${fmt(firmKPIs.revenueGoal)}`}
          pct={pct(firmKPIs.revenueActual, firmKPIs.revenueGoal)}
          trend={-3}
          prefix=""
        />
        <MetricCard
          title="New Households"
          actual={`${firmKPIs.newHHActual}`}
          goal={`${firmKPIs.newHHGoal}`}
          pct={pct(firmKPIs.newHHActual, firmKPIs.newHHGoal)}
          trend={2}
        />
        <MetricCard
          title="AUM"
          actual={`$${firmKPIs.aumActual}M`}
          goal={`$${firmKPIs.aumGoal}M`}
          pct={pct(firmKPIs.aumActual, firmKPIs.aumGoal)}
          trend={1}
        />
        <MetricCard
          title="Meetings Kept"
          actual={`${firmKPIs.meetingsKeptActual}%`}
          goal={`${firmKPIs.meetingsKeptGoal}%`}
          pct={pct(firmKPIs.meetingsKeptActual, firmKPIs.meetingsKeptGoal)}
          trend={-4}
        />
      </div>

      {/* Main content */}
      <div className="flex gap-5">
        {/* Left column */}
        <div className="w-2/3 min-w-0 space-y-5">
          {/* Date range filter + active range label */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: 'var(--lt-type-font-size-175)', color: 'var(--lt-color-content-secondary)', fontWeight: 'var(--lt-type-font-weight-medium)' }}>{subtitle}</span>
            <DateRangeFilter
              value={dateRange}
              custom={customRange}
              onChange={setDateRange}
              onCustomChange={setCustomRange}
            />
          </div>

          <RevenueChart data={revenueData} title="Revenue Trend — Actual vs Goal vs Prior Year" />

          {/* Advisor Performance table — WidgetCard with header action icons */}
          <WidgetCard
            title="Advisor Performance — Mequon"
            noBodyPad
            badge={<span style={{ fontSize: 'var(--lt-type-font-size-150)', color: 'var(--lt-color-content-secondary)' }}>5 of 12 shown</span>}
            onOpen={() => navigate('/team')}
          >
            <div style={{ overflowX: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--lt-type-font-size-175)' }}>
                <thead>
                  <tr style={{ background: 'var(--lt-color-neutral-1)', borderBottom: '1px solid var(--lt-color-border-subtle)' }}>
                    <th style={{ textAlign: 'left', padding: '0.5rem 1rem', fontSize: 'var(--lt-type-font-size-150)', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-content-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>Advisor <ChevronsUpDown size={11} /></span>
                    </th>
                    <th style={{ textAlign: 'right', padding: '0.5rem 1rem', fontSize: 'var(--lt-type-font-size-150)', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-content-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.25rem' }}>Revenue YTD <ChevronsUpDown size={11} /></span>
                    </th>
                    {['Rev %', 'New HH', 'AUM', 'Meetings Kept', 'FYC', 'Status'].map(h => (
                      <th key={h} style={{ textAlign: h === 'Status' ? 'center' : 'right', padding: '0.5rem 1rem', fontSize: 'var(--lt-type-font-size-150)', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-content-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {advisors.map((adv, i) => {
                    const revPct = pct(adv.revenueActual, adv.revenueGoal);
                    const pctColorVar = revPct >= 95 ? 'var(--lt-color-comm-success-fg)' : revPct >= 80 ? 'var(--lt-color-comm-warning-fg)' : 'var(--lt-color-comm-critical-fg)';
                    return (
                      <tr
                        key={adv.id}
                        style={{
                          borderBottom: '1px solid var(--lt-color-border-subtle)',
                          background: i % 2 === 0 ? 'var(--lt-color-background-default)' : 'var(--lt-color-neutral-1)',
                          cursor: 'pointer',
                          transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'var(--lt-color-ultramarine-1)')}
                        onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? 'var(--lt-color-background-default)' : 'var(--lt-color-neutral-1)')}
                        onClick={() => navigate('/individual')}
                      >
                        <td style={{ padding: '0.75rem 1rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                            <div style={{ width: '1.75rem', height: '1.75rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.6875rem', fontWeight: 600, flexShrink: 0, background: adv.avatarColor }}>
                              {adv.initials}
                            </div>
                            <div>
                              <div style={{ fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-actionable-enabled)' }}>{adv.name}</div>
                              <div style={{ fontSize: 'var(--lt-type-font-size-150)', color: 'var(--lt-color-content-secondary)' }}>{adv.title}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '0.75rem 1rem', textAlign: 'right', fontWeight: 600, color: 'var(--lt-color-content-default)' }}>{fmtShort(adv.revenueActual)}</td>
                        <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}><span style={{ fontWeight: 600, color: pctColorVar }}>{revPct}%</span></td>
                        <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                          <span style={{ color: 'var(--lt-color-content-default)' }}>{adv.newHHActual}</span>
                          <span style={{ color: 'var(--lt-color-content-secondary)', fontSize: 'var(--lt-type-font-size-150)', marginLeft: '0.25rem' }}>/ {adv.newHHGoal}</span>
                        </td>
                        <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                          <span style={{ color: 'var(--lt-color-content-default)' }}>${adv.aumActual}M</span>
                          <span style={{ color: 'var(--lt-color-content-secondary)', fontSize: 'var(--lt-type-font-size-150)', marginLeft: '0.25rem' }}>/ ${adv.aumGoal}M</span>
                        </td>
                        <td style={{ padding: '0.75rem 1rem', textAlign: 'right', color: 'var(--lt-color-content-default)' }}>{adv.meetingsKeptActual}%</td>
                        <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                          <span style={{ color: adv.fycActual < adv.fycGoal * 0.8 ? 'var(--lt-color-comm-critical-fg)' : 'var(--lt-color-content-default)', fontWeight: adv.fycActual < adv.fycGoal * 0.8 ? 600 : 400 }}>
                            ${(adv.fycActual / 1000).toFixed(0)}K
                          </span>
                        </td>
                        <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}><StatusBadge status={adv.status} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </WidgetCard>

          {/* Advisor Revenue vs Goal bar chart — WidgetCard */}
          <WidgetCard title="Advisor Revenue vs Goal — Mequon" onOpen={() => navigate('/team')}>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={revenueBar} margin={{ top: 4, right: 12, left: 0, bottom: 4 }} barGap={3}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e9f1" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#5c697f' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={fmtShort} tick={{ fontSize: 11, fill: '#5c697f' }} axisLine={false} tickLine={false} width={50} />
                <Tooltip formatter={(v) => [typeof v === 'number' ? fmtShort(v) : String(v ?? '')]} />
                <Legend wrapperStyle={{ fontSize: 12, color: '#5c697f' }} />
                <Bar dataKey="actual" name="Actual" fill="#3157e1" radius={[3, 3, 0, 0]} maxBarSize={40}>
                  {revenueBar.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.actual / entry.goal >= 0.95 ? '#008357' : entry.actual / entry.goal >= 0.8 ? '#c24700' : '#c93939'}
                    />
                  ))}
                </Bar>
                <Bar dataKey="goal" name="Goal" fill="#e5e9f1" radius={[3, 3, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </WidgetCard>
        </div>

        {/* Right sidebar */}
        <div className="w-1/3 flex-shrink-0 space-y-4">
          <WidgetCard
            title="Team Goal Progress"
            onOpen={() => navigate('/team')}
          >
            <GoalProgressBar
              label="Revenue"
              actual={`$${(northTeamKPIs.revenueActual / 1000).toFixed(0)}K`}
              goal={`$${(northTeamKPIs.revenueGoal / 1000).toFixed(0)}K`}
              pct={pct(northTeamKPIs.revenueActual, northTeamKPIs.revenueGoal)}
            />
            <GoalProgressBar
              label="New Households"
              actual={`${northTeamKPIs.newHHActual}`}
              goal={`${northTeamKPIs.newHHGoal}`}
              pct={pct(northTeamKPIs.newHHActual, northTeamKPIs.newHHGoal)}
            />
            <GoalProgressBar
              label="AUM"
              actual={`$${northTeamKPIs.aumActual}M`}
              goal={`$${northTeamKPIs.aumGoal}M`}
              pct={pct(northTeamKPIs.aumActual * 100, northTeamKPIs.aumGoal * 100)}
            />
            <GoalProgressBar
              label="Meetings Kept"
              actual={`${northTeamKPIs.meetingsKeptActual}%`}
              goal={`${northTeamKPIs.meetingsKeptGoal}%`}
              pct={pct(northTeamKPIs.meetingsKeptActual, northTeamKPIs.meetingsKeptGoal)}
            />
            <GoalProgressBar
              label="FYC"
              actual={`$${(northTeamKPIs.fycActual / 1000).toFixed(0)}K`}
              goal={`$${(northTeamKPIs.fycGoal / 1000).toFixed(0)}K`}
              pct={pct(northTeamKPIs.fycActual, northTeamKPIs.fycGoal)}
            />
          </WidgetCard>

          <WidgetCard
            title="Coaching Opportunities"
            onOpen={() => navigate('/coaching')}
            badge={
              <span className="lw-badge lw-badge--critical">
                {firmCoachingAlerts.length}
              </span>
            }
          >
            <div style={{ marginTop: '-0.125rem' }}>
              {firmCoachingAlerts.map((alert) => (
                <CoachingAlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          </WidgetCard>

          <WidgetCard title="Historical Context">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {firmInsights.map((insight) => (
                <div key={insight.id} style={{
                  display: 'flex', alignItems: 'flex-start', gap: '0.5rem', padding: '0.625rem',
                  borderRadius: 'var(--lt-border-radius-large)',
                  background: insight.trend === 'positive' ? 'var(--lt-color-comm-success-bg)' : insight.trend === 'negative' ? 'var(--lt-color-comm-critical-bg)' : 'var(--lt-color-neutral-1)',
                }}>
                  <span style={{ fontSize: '1rem', flexShrink: 0 }}>{insight.icon}</span>
                  <div>
                    <p style={{ margin: 0, fontSize: 'var(--lt-type-font-size-175)', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-content-default)' }}>{insight.title}</p>
                    <p style={{ margin: '0.125rem 0 0', fontSize: 'var(--lt-type-font-size-150)', color: 'var(--lt-color-content-secondary)', lineHeight: 1.5 }}>{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </WidgetCard>
        </div>
      </div>
    </div>
  );
}
