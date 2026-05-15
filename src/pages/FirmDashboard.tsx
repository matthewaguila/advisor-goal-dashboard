import { useNavigate } from 'react-router-dom';
import MetricCard from '../components/MetricCard';
import RevenueChart from '../components/RevenueChart';
import PerformanceTable from '../components/PerformanceTable';
import CoachingAlertCard from '../components/CoachingAlert';
import {
  firmKPIs,
  firmRevenueData,
  teamData,
  firmCoachingAlerts,
  firmInsights,
} from '../data/mockData';
import { TrendingDown } from 'lucide-react';

function fmt(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return `${n}`;
}

function pct(actual: number, goal: number) {
  return Math.round((actual / goal) * 100);
}

export default function FirmDashboard() {
  const navigate = useNavigate();
  const tabs = ['Firm', 'Teams', 'Individual'];

  return (
    <div className="p-6">
      {/* Page header + tabs */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Firm Overview</h2>
          <p className="text-sm text-gray-500 mt-0.5">YTD Performance · January – October 2025</p>
        </div>
        <div className="flex items-center border border-gray-200 rounded-md overflow-hidden text-sm bg-white">
          {tabs.map((t, i) => (
            <button
              key={t}
              onClick={() => {
                if (t === 'Teams') navigate('/team');
                if (t === 'Individual') navigate('/individual');
              }}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                i === 0 ? 'text-white' : 'text-gray-500 hover:bg-gray-50'
              }`}
              style={i === 0 ? { background: '#003366' } : {}}
            >
              {t}
            </button>
          ))}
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

      {/* Main content: chart + table + sidebar */}
      <div className="flex gap-5">
        {/* Left: chart + table */}
        <div className="flex-1 min-w-0 space-y-5">
          <RevenueChart data={firmRevenueData} title="Revenue Trend — Actual vs Goal vs Prior Year" />
          <PerformanceTable teams={teamData} onSelect={(_id) => navigate('/team')} />
        </div>

        {/* Right sidebar */}
        <div className="w-72 flex-shrink-0 space-y-4">
          {/* Coaching panel */}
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

          {/* Historical Context */}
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

          {/* FYC Panel */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">FYC (First Year Commission)</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Firm YTD</span>
                <span className="font-semibold text-amber-600">${fmt(firmKPIs.fycActual)} <span className="text-gray-400">/ ${fmt(firmKPIs.fycGoal)} goal</span></span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="h-2 rounded-full bg-amber-500" style={{ width: `${(firmKPIs.fycActual / firmKPIs.fycGoal) * 100}%` }} />
              </div>
              <div className="flex items-center gap-1 text-xs text-amber-700 bg-amber-50 px-2 py-1 rounded">
                <TrendingDown size={11} />
                <span>{pct(firmKPIs.fycActual, firmKPIs.fycGoal)}% to goal — South Region lagging</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
