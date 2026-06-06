import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import MetricCard from '../components/MetricCard';
import CoachingAlertCard from '../components/CoachingAlert';
import GoalProgressBar from '../components/GoalProgressBar';
import GoalStructureModal from '../components/GoalStructureModal';
import DateRangeFilter from '../components/DateRangeFilter';
import WidgetCard from '../components/WidgetCard';
import type { DateRangeKey, CustomRange } from '../utils/dateRangeData';
import { advisorData, weeklyActivityData, individualCoachingAlerts, individualInsights } from '../data/mockData';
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
import { Mail, Phone, MapPin, Award, Settings } from 'lucide-react';

function pct(actual: number, goal: number) {
  return Math.round((actual / goal) * 100);
}

function scaleValue(n: number, factor: number) {
  return Math.round(n * factor);
}

function getRangeFactor(range: DateRangeKey, custom: CustomRange): number {
  if (range === 'last-quarter') return 3 / 10;
  if (range === 'last-year') return (12 / 10) * 0.97;
  if (range === 'custom' && custom.from && custom.to) {
    const from = new Date(custom.from);
    const to = new Date(custom.to);
    let months = 0;
    for (let i = 0; i < 10; i++) {
      const d = new Date(2025, i, 1);
      if (d >= from && d <= to) months++;
    }
    return Math.max(months, 1) / 10;
  }
  return 1;
}

function getStatusFillClass(pctValue: number) {
  if (pctValue >= 95) return 'lw-bar-fill lw-bar-fill--success';
  if (pctValue >= 80) return 'lw-bar-fill lw-bar-fill--warning';
  return 'lw-bar-fill lw-bar-fill--critical';
}

function getInsightBackground(trend: 'positive' | 'negative' | 'neutral') {
  if (trend === 'positive') return 'var(--lt-color-comm-success-bg)';
  if (trend === 'negative') return 'var(--lt-color-comm-critical-bg)';
  return 'var(--lt-color-neutral-1)';
}

const pageStyle = { padding: '1.5rem' };
const sectionTitleStyle = {
  fontSize: 'var(--lt-type-font-size-225)',
  fontWeight: 'var(--lt-type-font-weight-medium)',
  color: 'var(--lt-color-content-default)',
  margin: 0,
};
const cardHeaderStyle = {
  margin: '0 0 1rem',
  fontSize: 'var(--lt-type-font-size-175)',
  fontWeight: 'var(--lt-type-font-weight-medium)',
  color: 'var(--lt-color-content-default)',
};
const bodyTextStyle = { color: 'var(--lt-color-content-default)' };
const secondaryTextStyle = { color: 'var(--lt-color-content-secondary)' };
const smallSecondaryTextStyle = {
  fontSize: 'var(--lt-type-font-size-150)',
  color: 'var(--lt-color-content-secondary)',
};
const smallLabelStyle = {
  margin: '0 0 0.5rem',
  fontSize: 'var(--lt-type-font-size-150)',
  fontWeight: 'var(--lt-type-font-weight-medium)',
  color: 'var(--lt-color-content-secondary)',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.06em',
};
const metricValueStyle = {
  fontSize: 'var(--lt-type-font-size-150)',
  fontWeight: 600,
  color: 'var(--lt-color-content-default)',
};
const avatarTextStyle = {
  fontSize: '0.6875rem',
  fontWeight: 600,
  color: '#fff',
};

export default function IndividualDashboard() {
  const navigate = useNavigate();
  const advisor = advisorData[0];
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [dateRange, setDateRange] = useState<DateRangeKey>('current');
  const [customRange, setCustomRange] = useState<CustomRange>({ from: '2025-01-01', to: '2025-10-31' });

  const factor = useMemo(() => getRangeFactor(dateRange, customRange), [dateRange, customRange]);

  const scaledAdvisor = useMemo(() => ({
    ...advisor,
    revenueActual: scaleValue(advisor.revenueActual, factor),
    revenueGoal: scaleValue(advisor.revenueGoal, factor),
    newHHActual: scaleValue(advisor.newHHActual, factor),
    newHHGoal: scaleValue(advisor.newHHGoal, factor),
    fycActual: scaleValue(advisor.fycActual, factor),
    fycGoal: scaleValue(advisor.fycGoal, factor),
  }), [advisor, factor]);

  const scaledActivity = useMemo(() => {
    if (dateRange === 'last-quarter') return weeklyActivityData.slice(4);
    if (dateRange === 'last-year') return weeklyActivityData.map((w) => ({
      ...w,
      dials: Math.round(w.dials * 0.97),
      appointments: Math.round(w.appointments * 0.97),
      newHouseholds: Math.round(w.newHouseholds * 0.97),
    }));
    if (dateRange === 'custom') {
      const weeks = Math.max(1, Math.round(factor * 8));
      return weeklyActivityData.slice(0, weeks);
    }
    return weeklyActivityData;
  }, [dateRange, factor]);

  const rangeSubtitle =
    dateRange === 'current' ? 'YTD · Jan – Oct 2025'
    : dateRange === 'last-quarter' ? 'Last Quarter · Q3 2025 (Jul – Sep)'
    : dateRange === 'last-year' ? 'Last Year · Full Year 2024'
    : 'Custom range';

  return (
    <div style={pageStyle}>
      {showGoalModal && <GoalStructureModal onClose={() => setShowGoalModal(false)} />}

      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 style={sectionTitleStyle}>{advisor.name}</h2>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowGoalModal(true)} className="lw-btn">
            <Settings size={15} />
            Goal Settings
          </button>
          <div className="lw-seg-tabs-rect">
            {(['Firm', 'Individual'] as const).map((t) => (
              <button
                key={t}
                onClick={() => { if (t === 'Firm') navigate('/firm'); }}
                className={t === 'Individual' ? 'lw-seg-tab-rect lw-seg-tab-rect--active' : 'lw-seg-tab-rect'}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lw-widget-card" style={{ padding: '1rem', marginBottom: '1.25rem' }}>
        <div className="flex items-center gap-5">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: advisor.avatarColor, ...avatarTextStyle }}
          >
            {advisor.initials}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <h3 style={{ ...cardHeaderStyle, margin: 0 }}>{advisor.name}</h3>
              <span className="lw-badge lw-badge--warning">Near Miss</span>
            </div>
            <p style={{ ...secondaryTextStyle, margin: 0, fontSize: 'var(--lt-type-font-size-175)' }}>
              {advisor.title} · {advisor.team}
            </p>
            <div className="flex items-center gap-4 mt-2" style={{ ...smallSecondaryTextStyle }}>
              <span className="flex items-center gap-1"><Mail size={12} /> sarah.mitchell@lakeside.nm.com</span>
              <span className="flex items-center gap-1"><Phone size={12} /> (414) 555-0182</span>
              <span className="flex items-center gap-1"><MapPin size={12} /> Milwaukee, WI</span>
              <span className="flex items-center gap-1"><Award size={12} /> 8 years at NM</span>
            </div>
          </div>
          <div className="text-right">
            <div style={{ ...bodyTextStyle, fontSize: 'var(--lt-type-font-size-300)', fontWeight: 600 }}>
              ${(advisor.revenueActual / 1000).toFixed(0)}K
            </div>
            <div style={smallSecondaryTextStyle}>YTD Revenue</div>
            <div style={{ fontSize: 'var(--lt-type-font-size-150)', fontWeight: 600, color: 'var(--lt-color-comm-warning-fg)', marginTop: '0.125rem' }}>
              {pct(advisor.revenueActual, advisor.revenueGoal)}% to ${(advisor.revenueGoal / 1000).toFixed(0)}K goal
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-5">
        <MetricCard
          title="Revenue YTD"
          actual={`$${(advisor.revenueActual / 1000).toFixed(0)}K`}
          goal={`$${(advisor.revenueGoal / 1000).toFixed(0)}K`}
          pct={pct(advisor.revenueActual, advisor.revenueGoal)}
          trend={2}
        />
        <MetricCard
          title="New Households"
          actual={`${advisor.newHHActual}`}
          goal={`${advisor.newHHGoal}`}
          pct={pct(advisor.newHHActual, advisor.newHHGoal)}
          trend={14}
        />
        <MetricCard
          title="AUM"
          actual={`$${advisor.aumActual}M`}
          goal={`$${advisor.aumGoal}M`}
          pct={pct(advisor.aumActual * 100, advisor.aumGoal * 100)}
          trend={5}
        />
        <MetricCard
          title="Meetings Kept"
          actual={`${advisor.meetingsKeptActual}%`}
          goal={`${advisor.meetingsKeptGoal}%`}
          pct={pct(advisor.meetingsKeptActual, advisor.meetingsKeptGoal)}
          trend={-1}
        />
      </div>

      <div className="flex gap-5">
        <div className="w-2/3 min-w-0 space-y-5">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span style={{ ...smallSecondaryTextStyle, fontWeight: 'var(--lt-type-font-weight-medium)' }}>{rangeSubtitle}</span>
            <DateRangeFilter
              value={dateRange}
              custom={customRange}
              onChange={setDateRange}
              onCustomChange={setCustomRange}
            />
          </div>

          <WidgetCard title="Weekly Activity — Last 8 Weeks">
            <div className="flex justify-end mb-4">
              <span style={smallSecondaryTextStyle}>Dials · Appointments · New Households</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={scaledActivity} margin={{ top: 4, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e9f1" />
                <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#5c697f' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#5c697f' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12, color: '#5c697f' }} />
                <Line type="monotone" dataKey="dials" name="Dials" stroke="#003366" strokeWidth={2.5} dot={{ r: 3, fill: '#003366' }} />
                <Line type="monotone" dataKey="goalDials" name="Dial Goal" stroke="#003366" strokeWidth={1.5} strokeDasharray="5 4" dot={false} />
                <Line type="monotone" dataKey="appointments" name="Appointments" stroke="#8B6914" strokeWidth={2} dot={{ r: 3, fill: '#8B6914' }} />
                <Line type="monotone" dataKey="newHouseholds" name="New Households" stroke="var(--lt-color-comm-success-fg)" strokeWidth={1.5} strokeDasharray="3 3" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </WidgetCard>

          <WidgetCard title="Goal Breakdown — All Metrics">
            <div className="grid grid-cols-2 gap-x-8">
              <div>
                <GoalProgressBar
                  label="Revenue YTD"
                  actual={`$${(scaledAdvisor.revenueActual / 1000).toFixed(0)}K`}
                  goal={`$${(scaledAdvisor.revenueGoal / 1000).toFixed(0)}K`}
                  pct={pct(scaledAdvisor.revenueActual, scaledAdvisor.revenueGoal)}
                />
                <GoalProgressBar
                  label="New Households"
                  actual={`${scaledAdvisor.newHHActual}`}
                  goal={`${scaledAdvisor.newHHGoal}`}
                  pct={pct(scaledAdvisor.newHHActual, scaledAdvisor.newHHGoal)}
                />
                <GoalProgressBar
                  label="AUM"
                  actual={`$${advisor.aumActual}M`}
                  goal={`$${advisor.aumGoal}M`}
                  pct={pct(advisor.aumActual * 100, advisor.aumGoal * 100)}
                />
              </div>
              <div>
                <GoalProgressBar
                  label="Meetings Kept"
                  actual={`${advisor.meetingsKeptActual}%`}
                  goal={`${advisor.meetingsKeptGoal}%`}
                  pct={pct(advisor.meetingsKeptActual, advisor.meetingsKeptGoal)}
                />
                <GoalProgressBar
                  label="FYC"
                  actual={`$${(scaledAdvisor.fycActual / 1000).toFixed(0)}K`}
                  goal={`$${(scaledAdvisor.fycGoal / 1000).toFixed(0)}K`}
                  pct={pct(scaledAdvisor.fycActual, scaledAdvisor.fycGoal)}
                />
              </div>
            </div>
          </WidgetCard>

          <WidgetCard title="Monthly Breakdown — All Metrics">
            <div className="grid grid-cols-2 gap-x-8 gap-y-5">
              <div>
                <p style={smallLabelStyle}>Revenue</p>
                <div className="space-y-1.5">
                  {[
                    { month: 'Aug', val: 34200 },
                    { month: 'Sep', val: 29800 },
                    { month: 'Oct', val: 38100 },
                    { month: 'Nov (est)', val: 31000 },
                  ].map((row) => (
                    <div key={row.month} className="flex items-center gap-2">
                      <span className="w-16 flex-shrink-0" style={smallSecondaryTextStyle}>{row.month}</span>
                      <div className="lw-bar-track flex-1">
                        <div className="lw-bar-fill" style={{ width: `${(row.val / 50000) * 100}%`, background: '#003366' }} />
                      </div>
                      <span className="w-14 text-right" style={metricValueStyle}>${(row.val / 1000).toFixed(1)}K</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p style={smallLabelStyle}>New Households</p>
                <div className="space-y-1.5">
                  {[
                    { month: 'Aug', val: 3, max: 5 },
                    { month: 'Sep', val: 2, max: 5 },
                    { month: 'Oct', val: 4, max: 5 },
                    { month: 'Nov (est)', val: 2, max: 5 },
                  ].map((row) => (
                    <div key={row.month} className="flex items-center gap-2">
                      <span className="w-16 flex-shrink-0" style={smallSecondaryTextStyle}>{row.month}</span>
                      <div className="lw-bar-track flex-1">
                        <div className="lw-bar-fill lw-bar-fill--success" style={{ width: `${(row.val / row.max) * 100}%` }} />
                      </div>
                      <span className="w-14 text-right" style={metricValueStyle}>{row.val} HH</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p style={smallLabelStyle}>AUM (Net New)</p>
                <div className="space-y-1.5">
                  {[
                    { month: 'Aug', val: 1.2, max: 2.0 },
                    { month: 'Sep', val: 0.8, max: 2.0 },
                    { month: 'Oct', val: 1.5, max: 2.0 },
                    { month: 'Nov (est)', val: 0.9, max: 2.0 },
                  ].map((row) => (
                    <div key={row.month} className="flex items-center gap-2">
                      <span className="w-16 flex-shrink-0" style={smallSecondaryTextStyle}>{row.month}</span>
                      <div className="lw-bar-track flex-1">
                        <div className="lw-bar-fill" style={{ width: `${(row.val / row.max) * 100}%`, background: 'var(--lt-color-ultramarine-70)' }} />
                      </div>
                      <span className="w-14 text-right" style={metricValueStyle}>+${row.val}M</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p style={smallLabelStyle}>FYC</p>
                <div className="space-y-1.5">
                  {[
                    { month: 'Aug', val: 8100, max: 12000 },
                    { month: 'Sep', val: 6400, max: 12000 },
                    { month: 'Oct', val: 9200, max: 12000 },
                    { month: 'Nov (est)', val: 7300, max: 12000 },
                  ].map((row) => (
                    <div key={row.month} className="flex items-center gap-2">
                      <span className="w-16 flex-shrink-0" style={smallSecondaryTextStyle}>{row.month}</span>
                      <div className="lw-bar-track flex-1">
                        <div className="lw-bar-fill" style={{ width: `${(row.val / row.max) * 100}%`, background: '#8B6914' }} />
                      </div>
                      <span className="w-14 text-right" style={metricValueStyle}>${(row.val / 1000).toFixed(1)}K</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-2">
                <p style={smallLabelStyle}>Meetings Kept</p>
                <div className="grid grid-cols-2 gap-x-8 gap-y-1.5">
                  {[
                    { month: 'Aug', val: 89 },
                    { month: 'Sep', val: 92 },
                    { month: 'Oct', val: 85 },
                    { month: 'Nov (est)', val: 90 },
                  ].map((row) => (
                    <div key={row.month} className="flex items-center gap-2">
                      <span className="w-16 flex-shrink-0" style={smallSecondaryTextStyle}>{row.month}</span>
                      <div className="lw-bar-track flex-1">
                        <div className={getStatusFillClass(row.val)} style={{ width: `${row.val}%` }} />
                      </div>
                      <span className="w-10 text-right" style={metricValueStyle}>{row.val}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </WidgetCard>
        </div>

        <div className="w-1/3 flex-shrink-0 space-y-4">
          <WidgetCard title="Personalized Coaching">
            {individualCoachingAlerts.map((a) => (
              <CoachingAlertCard key={a.id} alert={a} />
            ))}
          </WidgetCard>

          <WidgetCard title="Historical Context">
            <div className="space-y-3">
              {individualInsights.map((insight) => (
                <div
                  key={insight.id}
                  className="flex items-start gap-2 p-2.5 rounded-md"
                  style={{ background: getInsightBackground(insight.trend) }}
                >
                  <span className="flex-shrink-0" style={{ ...bodyTextStyle, fontSize: 'var(--lt-type-font-size-200)' }}>{insight.icon}</span>
                  <div>
                    <p style={{ margin: 0, fontSize: 'var(--lt-type-font-size-150)', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-content-default)' }}>
                      {insight.title}
                    </p>
                    <p style={{ margin: '0.125rem 0 0', fontSize: 'var(--lt-type-font-size-150)', lineHeight: 1.5, color: 'var(--lt-color-content-secondary)' }}>
                      {insight.description}
                    </p>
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
