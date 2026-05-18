import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import MetricCard from '../components/MetricCard';
import RevenueChart from '../components/RevenueChart';
import CoachingAlertCard from '../components/CoachingAlert';
import GoalProgressBar from '../components/GoalProgressBar';
import { StatusBadge } from '../components/PerformanceTable';
import GoalStructureModal from '../components/GoalStructureModal';
import DateRangeFilter from '../components/DateRangeFilter';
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
import { ChevronsUpDown, Settings } from 'lucide-react';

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
  const [dateRange, setDateRange] = useState<DateRangeKey>('current');
  const [customRange, setCustomRange] = useState<CustomRange>({ from: '2025-01-01', to: '2025-10-31' });

  const { revenueData, advisors, revenueBar, subtitle } = useMemo(
    () => getRangeData(dateRange, customRange),
    [dateRange, customRange],
  );

  return (
    <div className="p-6">
      {showGoalModal && <GoalStructureModal onClose={() => setShowGoalModal(false)} />}

      {/* Page header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Goal Tracking</h2>
          <p className="text-sm text-gray-500 mt-0.5">YTD Performance · January – October 2025</p>        </div>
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
              onClick={() => { if (t === 'Individual') navigate('/individual'); }}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                t === 'Firm' ? 'text-white' : 'text-gray-500 hover:bg-gray-50'
              }`}
              style={t === 'Firm' ? { background: '#003366' } : {}}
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
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="text-xs text-gray-500 font-medium">{subtitle}</span>
            <DateRangeFilter
              value={dateRange}
              custom={customRange}
              onChange={setDateRange}
              onCustomChange={setCustomRange}
            />
          </div>

          <RevenueChart data={revenueData} title="Revenue Trend — Actual vs Goal vs Prior Year" />

          {/* Advisor Performance table */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">Advisor Performance — Mequon</h3>
              <span className="text-xs text-gray-400">5 of 12 shown</span>
            </div>
            <div className="overflow-x-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      <span className="flex items-center gap-1">Advisor <ChevronsUpDown size={11} /></span>
                    </th>
                    <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      <span className="flex items-center justify-end gap-1">Revenue YTD <ChevronsUpDown size={11} /></span>
                    </th>
                    <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Rev %</th>
                    <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">New HH</th>
                    <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">AUM</th>
                    <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Meetings Kept</th>
                    <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">FYC</th>
                    <th className="text-center px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {advisors.map((adv, i) => {
                    const revPct = pct(adv.revenueActual, adv.revenueGoal);
                    const pctColor = revPct >= 95 ? 'text-green-700' : revPct >= 80 ? 'text-amber-600' : 'text-red-600';
                    return (
                      <tr
                        key={adv.id}
                        className={`border-b border-gray-50 hover:bg-blue-50 cursor-pointer transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
                        onClick={() => navigate('/individual')}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                              style={{ background: adv.avatarColor }}>
                              {adv.initials}
                            </div>
                            <div>
                              <div className="font-medium text-blue-700 hover:underline text-sm">{adv.name}</div>
                              <div className="text-xs text-gray-400">{adv.title}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-gray-900">{fmtShort(adv.revenueActual)}</td>
                        <td className="px-4 py-3 text-right"><span className={`text-sm font-semibold ${pctColor}`}>{revPct}%</span></td>
                        <td className="px-4 py-3 text-right">
                          <span className="text-gray-900">{adv.newHHActual}</span>
                          <span className="text-gray-400 text-xs ml-1">/ {adv.newHHGoal}</span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="text-gray-900">${adv.aumActual}M</span>
                          <span className="text-gray-400 text-xs ml-1">/ ${adv.aumGoal}M</span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="text-gray-900">{adv.meetingsKeptActual}%</span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className={adv.fycActual < adv.fycGoal * 0.8 ? 'text-red-600 font-semibold' : 'text-gray-900'}>${(adv.fycActual / 1000).toFixed(0)}K</span>
                        </td>
                        <td className="px-4 py-3 text-center"><StatusBadge status={adv.status} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Advisor Revenue vs Goal bar chart */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Advisor Revenue vs Goal — Mequon</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={revenueBar} margin={{ top: 4, right: 12, left: 0, bottom: 4 }} barGap={3}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={fmtShort} tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} width={50} />
                <Tooltip formatter={(v) => [typeof v === 'number' ? fmtShort(v) : String(v ?? '')]} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="actual" name="Actual" fill="#003366" radius={[3, 3, 0, 0]} maxBarSize={40}>
                  {revenueBar.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.actual / entry.goal >= 0.95 ? '#16A34A' : entry.actual / entry.goal >= 0.8 ? '#D97706' : '#DC2626'}
                    />
                  ))}
                </Bar>
                <Bar dataKey="goal" name="Goal" fill="#E5E7EB" radius={[3, 3, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="w-1/3 flex-shrink-0 space-y-4">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Team Goal Progress</h3>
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
          </div>

          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-700">Coaching Opportunities</h3>
              <span className="text-xs font-bold text-white px-2 py-0.5 rounded-full" style={{ background: '#DC2626' }}>
                {firmCoachingAlerts.length}
              </span>
            </div>
            <div className="space-y-0">
              {firmCoachingAlerts.map((alert) => (
                <CoachingAlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Historical Context</h3>
            <div className="space-y-3">
              {firmInsights.map((insight) => (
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
