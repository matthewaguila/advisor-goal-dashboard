import { useNavigate } from 'react-router-dom';
import MetricCard from '../components/MetricCard';
import CoachingAlertCard from '../components/CoachingAlert';
import GoalProgressBar from '../components/GoalProgressBar';
import { StatusBadge } from '../components/PerformanceTable';
import {
  northTeamKPIs,
  advisorData,
  northRegionRevenueBar,
  teamCoachingAlerts,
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
import { ChevronsUpDown, ChevronLeft } from 'lucide-react';

function fmt(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(2)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
  return `$${n}`;
}

function fmtShort(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
  return `$${n}`;
}

function pct(actual: number, goal: number) {
  return Math.round((actual / goal) * 100);
}

export default function TeamDashboard() {
  const navigate = useNavigate();
  const tabs = ['Firm', 'Teams', 'Individual'];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/firm')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800">
            <ChevronLeft size={15} /> Firm
          </button>
          <div className="w-px h-4 bg-gray-200" />
          <div>
            <h2 className="text-xl font-bold text-gray-900">North Region</h2>
            <p className="text-sm text-gray-500 mt-0.5">12 Advisors · YTD Performance</p>
          </div>
        </div>
        <div className="flex items-center border border-gray-200 rounded-md overflow-hidden text-sm bg-white">
          {tabs.map((t, i) => (
            <button
              key={t}
              onClick={() => {
                if (t === 'Firm') navigate('/firm');
                if (t === 'Individual') navigate('/individual');
              }}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                i === 1 ? 'text-white' : 'text-gray-500 hover:bg-gray-50'
              }`}
              style={i === 1 ? { background: '#003366' } : {}}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-4 gap-4 mb-5">
        <MetricCard
          title="Team Revenue YTD"
          actual={`$${(northTeamKPIs.revenueActual / 1000000).toFixed(2)}M`}
          goal={`$${(northTeamKPIs.revenueGoal / 1000000).toFixed(2)}M`}
          pct={pct(northTeamKPIs.revenueActual, northTeamKPIs.revenueGoal)}
          trend={-1}
        />
        <MetricCard
          title="New Households"
          actual={`${northTeamKPIs.newHHActual}`}
          goal={`${northTeamKPIs.newHHGoal}`}
          pct={pct(northTeamKPIs.newHHActual, northTeamKPIs.newHHGoal)}
          trend={3}
        />
        <MetricCard
          title="AUM"
          actual={`$${northTeamKPIs.aumActual}M`}
          goal={`$${northTeamKPIs.aumGoal}M`}
          pct={pct(northTeamKPIs.aumActual * 100, northTeamKPIs.aumGoal * 100)}
          trend={2}
        />
        <MetricCard
          title="Meetings Kept"
          actual={`${northTeamKPIs.meetingsKeptActual}%`}
          goal={`${northTeamKPIs.meetingsKeptGoal}%`}
          pct={pct(northTeamKPIs.meetingsKeptActual, northTeamKPIs.meetingsKeptGoal)}
          trend={1}
        />
      </div>

      {/* Content */}
      <div className="flex gap-5">
        {/* Left: table + bar chart */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* Advisor table */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">Advisor Performance — North Region</h3>
              <span className="text-xs text-gray-400">5 of 12 shown</span>
            </div>
            <div className="overflow-x-auto">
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
                  {advisorData.map((adv, i) => {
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
                        <td className="px-4 py-3 text-right font-semibold text-gray-900">{fmt(adv.revenueActual)}</td>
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

          {/* Revenue bar chart */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Advisor Revenue vs Goal — North Region</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={northRegionRevenueBar} margin={{ top: 4, right: 12, left: 0, bottom: 4 }} barGap={3}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={fmtShort} tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} width={50} />
                <Tooltip formatter={(v) => [typeof v === 'number' ? fmtShort(v) : String(v ?? '')]} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="actual" name="Actual" fill="#003366" radius={[3, 3, 0, 0]} maxBarSize={40}>
                  {northRegionRevenueBar.map((entry) => (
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
        <div className="w-72 flex-shrink-0 space-y-4">
          {/* Coaching */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-700">Team Coaching</h3>
              <span className="text-xs font-bold text-white px-2 py-0.5 rounded-full" style={{ background: '#D97706' }}>
                {teamCoachingAlerts.length}
              </span>
            </div>
            {teamCoachingAlerts.map((a) => (
              <CoachingAlertCard key={a.id} alert={a} />
            ))}
          </div>

          {/* Team goal progress */}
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
        </div>
      </div>
    </div>
  );
}
