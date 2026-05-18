import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import MetricCard from '../components/MetricCard';
import CoachingAlertCard from '../components/CoachingAlert';
import GoalProgressBar from '../components/GoalProgressBar';
import GoalStructureModal from '../components/GoalStructureModal';
import DateRangeFilter from '../components/DateRangeFilter';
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

export default function IndividualDashboard() {
  const navigate = useNavigate();
  const advisor = advisorData[0];
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [dateRange, setDateRange] = useState<DateRangeKey>('current');
  const [customRange, setCustomRange] = useState<CustomRange>({ from: '2025-01-01', to: '2025-10-31' });

  const factor = useMemo(() => getRangeFactor(dateRange, customRange), [dateRange, customRange]);

  // Scale flow metrics; keep stock/rate metrics (AUM, meetingsKept) as-is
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
    if (dateRange === 'last-quarter') return weeklyActivityData.slice(4); // last 4 weeks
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
    <div className="p-6">
      {showGoalModal && <GoalStructureModal onClose={() => setShowGoalModal(false)} />}

      {/* Page header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{advisor.name}</h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowGoalModal(true)}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium border border-gray-200 rounded-md bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
          >
            <Settings size={15} />
            Goal Settings
          </button>
          <div className="flex items-center border border-gray-200 rounded-md overflow-hidden text-sm bg-white">
            {(['Firm', 'Individual'] as const).map((t) => (
              <button
                key={t}
                onClick={() => { if (t === 'Firm') navigate('/firm'); }}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  t === 'Individual' ? 'text-white' : 'text-gray-500 hover:bg-gray-50'
                }`}
                style={t === 'Individual' ? { background: '#003366' } : {}}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Advisor profile card */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 mb-5 flex items-center gap-5">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0"
          style={{ background: advisor.avatarColor }}
        >
          {advisor.initials}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="text-lg font-bold text-gray-900">{advisor.name}</h3>
            <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-semibold">Near Miss</span>
          </div>
          <p className="text-sm text-gray-500">{advisor.title} · {advisor.team}</p>
          <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
            <span className="flex items-center gap-1"><Mail size={12} /> sarah.mitchell@lakeside.nm.com</span>
            <span className="flex items-center gap-1"><Phone size={12} /> (414) 555-0182</span>
            <span className="flex items-center gap-1"><MapPin size={12} /> Milwaukee, WI</span>
            <span className="flex items-center gap-1"><Award size={12} /> 8 years at NM</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">${(advisor.revenueActual / 1000).toFixed(0)}K</div>
          <div className="text-xs text-gray-400">YTD Revenue</div>
          <div className="text-xs text-amber-600 font-semibold mt-0.5">
            {pct(advisor.revenueActual, advisor.revenueGoal)}% to ${(advisor.revenueGoal / 1000).toFixed(0)}K goal
          </div>
        </div>
      </div>

      {/* KPI cards */}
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

      {/* Charts + sidebar */}
      <div className="flex gap-5">
        {/* Left column */}
        <div className="w-2/3 min-w-0 space-y-5">

          {/* Shared date range filter */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="text-xs text-gray-500 font-medium">{rangeSubtitle}</span>
            <DateRangeFilter
              value={dateRange}
              custom={customRange}
              onChange={setDateRange}
              onCustomChange={setCustomRange}
            />
          </div>

          {/* Weekly activity chart */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700">Weekly Activity — Last 8 Weeks</h3>
              <span className="text-xs text-gray-400">Dials · Appointments · New Households</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={scaledActivity} margin={{ top: 4, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="dials" name="Dials" stroke="#003366" strokeWidth={2.5} dot={{ r: 3, fill: '#003366' }} />
                <Line type="monotone" dataKey="goalDials" name="Dial Goal" stroke="#003366" strokeWidth={1.5} strokeDasharray="5 4" dot={false} />
                <Line type="monotone" dataKey="appointments" name="Appointments" stroke="#8B6914" strokeWidth={2} dot={{ r: 3, fill: '#8B6914' }} />
                <Line type="monotone" dataKey="newHouseholds" name="New Households" stroke="#16A34A" strokeWidth={1.5} strokeDasharray="3 3" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Goal breakdown */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Goal Breakdown — All Metrics</h3>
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
          </div>

          {/* Monthly breakdown — all metrics */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Breakdown — All Metrics</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-5">
              {/* Revenue */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Revenue</p>
                <div className="space-y-1.5">
                  {[
                    { month: 'Aug', val: 34200 },
                    { month: 'Sep', val: 29800 },
                    { month: 'Oct', val: 38100 },
                    { month: 'Nov (est)', val: 31000 },
                  ].map((row) => (
                    <div key={row.month} className="flex items-center gap-2">
                      <span className="w-16 text-xs text-gray-500 flex-shrink-0">{row.month}</span>
                      <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full" style={{ width: `${(row.val / 50000) * 100}%`, background: '#003366' }} />
                      </div>
                      <span className="w-14 text-right text-xs font-semibold text-gray-700">${(row.val / 1000).toFixed(1)}K</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* New Households */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">New Households</p>
                <div className="space-y-1.5">
                  {[
                    { month: 'Aug', val: 3, max: 5 },
                    { month: 'Sep', val: 2, max: 5 },
                    { month: 'Oct', val: 4, max: 5 },
                    { month: 'Nov (est)', val: 2, max: 5 },
                  ].map((row) => (
                    <div key={row.month} className="flex items-center gap-2">
                      <span className="w-16 text-xs text-gray-500 flex-shrink-0">{row.month}</span>
                      <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full" style={{ width: `${(row.val / row.max) * 100}%`, background: '#16A34A' }} />
                      </div>
                      <span className="w-14 text-right text-xs font-semibold text-gray-700">{row.val} HH</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AUM (net new) */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">AUM (Net New)</p>
                <div className="space-y-1.5">
                  {[
                    { month: 'Aug', val: 1.2, max: 2.0 },
                    { month: 'Sep', val: 0.8, max: 2.0 },
                    { month: 'Oct', val: 1.5, max: 2.0 },
                    { month: 'Nov (est)', val: 0.9, max: 2.0 },
                  ].map((row) => (
                    <div key={row.month} className="flex items-center gap-2">
                      <span className="w-16 text-xs text-gray-500 flex-shrink-0">{row.month}</span>
                      <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full" style={{ width: `${(row.val / row.max) * 100}%`, background: '#7C3AED' }} />
                      </div>
                      <span className="w-14 text-right text-xs font-semibold text-gray-700">+${row.val}M</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FYC */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">FYC</p>
                <div className="space-y-1.5">
                  {[
                    { month: 'Aug', val: 8100, max: 12000 },
                    { month: 'Sep', val: 6400, max: 12000 },
                    { month: 'Oct', val: 9200, max: 12000 },
                    { month: 'Nov (est)', val: 7300, max: 12000 },
                  ].map((row) => (
                    <div key={row.month} className="flex items-center gap-2">
                      <span className="w-16 text-xs text-gray-500 flex-shrink-0">{row.month}</span>
                      <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full" style={{ width: `${(row.val / row.max) * 100}%`, background: '#8B6914' }} />
                      </div>
                      <span className="w-14 text-right text-xs font-semibold text-gray-700">${(row.val / 1000).toFixed(1)}K</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Meetings Kept */}
              <div className="col-span-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Meetings Kept</p>
                <div className="grid grid-cols-2 gap-x-8 gap-y-1.5">
                  {[
                    { month: 'Aug', val: 89 },
                    { month: 'Sep', val: 92 },
                    { month: 'Oct', val: 85 },
                    { month: 'Nov (est)', val: 90 },
                  ].map((row) => (
                    <div key={row.month} className="flex items-center gap-2">
                      <span className="w-16 text-xs text-gray-500 flex-shrink-0">{row.month}</span>
                      <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full"
                          style={{
                            width: `${row.val}%`,
                            background: row.val >= 95 ? '#16A34A' : row.val >= 80 ? '#D97706' : '#DC2626',
                          }}
                        />
                      </div>
                      <span className="w-10 text-right text-xs font-semibold text-gray-700">{row.val}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="w-1/3 flex-shrink-0 space-y-4">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-700">Personalized Coaching</h3>
            </div>
            {individualCoachingAlerts.map((a) => (
              <CoachingAlertCard key={a.id} alert={a} />
            ))}
          </div>

          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Historical Context</h3>
            <div className="space-y-3">
              {individualInsights.map((insight) => (
                <div key={insight.id} className={`flex items-start gap-2 p-2.5 rounded-md ${
                  insight.trend === 'positive' ? 'bg-green-50' : insight.trend === 'negative' ? 'bg-red-50' : 'bg-gray-50'
                }`}>
                  <span className="text-base flex-shrink-0">{insight.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">{insight.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
