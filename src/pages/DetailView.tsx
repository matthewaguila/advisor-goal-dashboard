import { useNavigate, useParams } from 'react-router-dom';
import { advisorData } from '../data/mockData';
import GoalProgressBar from '../components/GoalProgressBar';
import { ChevronLeft, TrendingUp, TrendingDown } from 'lucide-react';

function pct(actual: number, goal: number) {
  return Math.round((actual / goal) * 100);
}

function fmt(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(2)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
  return `$${n}`;
}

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
    <div className="p-6">
      <button onClick={() => navigate('/individual')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-5">
        <ChevronLeft size={15} /> Back to Advisors
      </button>

      <div className="max-w-4xl space-y-5">
        {/* Profile header */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
          <div className="flex items-start gap-5">
            <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
              style={{ background: advisor.avatarColor }}>
              {advisor.initials}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">{advisor.name}</h2>
              <p className="text-sm text-gray-500 mt-0.5">{advisor.title} · {advisor.team}</p>
              <div className="mt-3 flex gap-6">
                <div>
                  <div className="text-2xl font-bold text-gray-900">{fmt(advisor.revenueActual)}</div>
                  <div className="text-xs text-gray-400">Revenue YTD</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{fmt(advisor.revenueGoal)}</div>
                  <div className="text-xs text-gray-400">Annual Goal</div>
                </div>
                <div>
                  <div className={`text-2xl font-bold ${revPct >= 95 ? 'text-green-700' : revPct >= 80 ? 'text-amber-600' : 'text-red-600'}`}>
                    {revPct}%
                  </div>
                  <div className="text-xs text-gray-400">% to Goal</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{fmt(advisor.revenueGoal - advisor.revenueActual)}</div>
                  <div className="text-xs text-gray-400">Remaining Gap</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* All metrics */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">All Goal Metrics — Detailed</h3>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2">
            <GoalProgressBar label="Revenue YTD" actual={fmt(advisor.revenueActual)} goal={fmt(advisor.revenueGoal)} pct={revPct} />
            <GoalProgressBar label="New Households" actual={`${advisor.newHHActual}`} goal={`${advisor.newHHGoal}`} pct={pct(advisor.newHHActual, advisor.newHHGoal)} />
            <GoalProgressBar label="AUM" actual={`$${advisor.aumActual}M`} goal={`$${advisor.aumGoal}M`} pct={pct(advisor.aumActual * 100, advisor.aumGoal * 100)} />
            <GoalProgressBar label="Meetings Kept" actual={`${advisor.meetingsKeptActual}%`} goal={`${advisor.meetingsKeptGoal}%`} pct={pct(advisor.meetingsKeptActual, advisor.meetingsKeptGoal)} />
            <GoalProgressBar label="FYC" actual={`$${(advisor.fycActual / 1000).toFixed(0)}K`} goal={`$${(advisor.fycGoal / 1000).toFixed(0)}K`} pct={pct(advisor.fycActual, advisor.fycGoal)} />
          </div>
        </div>

        {/* Monthly revenue table */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Revenue History — 2025 YTD</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">Month</th>
                  <th className="text-right px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">Revenue</th>
                  <th className="text-right px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">Monthly Goal</th>
                  <th className="text-right px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">% to Goal</th>
                  <th className="text-right px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">vs Prior Month</th>
                </tr>
              </thead>
              <tbody>
                {monthly.map((row, i) => {
                  const monthlyGoal = advisor.revenueGoal / 12;
                  const p = pct(row.v, monthlyGoal);
                  const pcolor = p >= 95 ? 'text-green-700' : p >= 80 ? 'text-amber-600' : 'text-red-600';
                  const prev = i > 0 ? monthly[i - 1].v : null;
                  const diff = prev != null ? row.v - prev : null;
                  return (
                    <tr key={row.m} className={`border-b border-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                      <td className="px-3 py-2.5 font-medium text-gray-800">{row.m} 2025</td>
                      <td className="px-3 py-2.5 text-right font-semibold text-gray-900">{fmt(row.v)}</td>
                      <td className="px-3 py-2.5 text-right text-gray-500">{fmt(monthlyGoal)}</td>
                      <td className={`px-3 py-2.5 text-right font-semibold ${pcolor}`}>{p}%</td>
                      <td className="px-3 py-2.5 text-right">
                        {diff != null ? (
                          <span className={`flex items-center justify-end gap-1 text-xs font-semibold ${diff > 0 ? 'text-green-600' : 'text-red-500'}`}>
                            {diff > 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                            {diff > 0 ? '+' : ''}{fmt(diff)}
                          </span>
                        ) : <span className="text-gray-400">—</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
