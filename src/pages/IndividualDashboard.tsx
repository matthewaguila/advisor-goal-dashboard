import { useNavigate } from 'react-router-dom';
import MetricCard from '../components/MetricCard';
import CoachingAlertCard from '../components/CoachingAlert';
import GoalProgressBar from '../components/GoalProgressBar';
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
import { ChevronLeft, Mail, Phone, MapPin, Award } from 'lucide-react';

function pct(actual: number, goal: number) {
  return Math.round((actual / goal) * 100);
}

export default function IndividualDashboard() {
  const navigate = useNavigate();
  const advisor = advisorData[0]; // Sarah Mitchell
  const tabs = ['Firm', 'Teams', 'Individual'];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/team')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800">
            <ChevronLeft size={15} /> Team
          </button>
          <div className="w-px h-4 bg-gray-200" />
          <div>
            <h2 className="text-xl font-bold text-gray-900">{advisor.name}</h2>
            <p className="text-sm text-gray-500 mt-0.5">{advisor.title} · {advisor.team}</p>
          </div>
        </div>
        <div className="flex items-center border border-gray-200 rounded-md overflow-hidden text-sm bg-white">
          {tabs.map((t, i) => (
            <button
              key={t}
              onClick={() => {
                if (t === 'Firm') navigate('/firm');
                if (t === 'Teams') navigate('/team');
              }}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                i === 2 ? 'text-white' : 'text-gray-500 hover:bg-gray-50'
              }`}
              style={i === 2 ? { background: '#003366' } : {}}
            >
              {t}
            </button>
          ))}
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
            <span className="flex items-center gap-1"><Phone size={12} /> (312) 555-0182</span>
            <span className="flex items-center gap-1"><MapPin size={12} /> Chicago, IL</span>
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
        {/* Left */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* Weekly activity chart */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700">Weekly Activity — Last 8 Weeks</h3>
              <span className="text-xs text-gray-400">Dials · Appointments · New Households</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={weeklyActivityData} margin={{ top: 4, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="dials" name="Dials" stroke="#003366" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="goalDials" name="Dial Goal" stroke="#003366" strokeWidth={1.5} strokeDasharray="5 4" dot={false} />
                <Line type="monotone" dataKey="appointments" name="Appointments" stroke="#8B6914" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="newHouseholds" name="New Households" stroke="#16A34A" strokeWidth={2} dot={{ r: 3 }} />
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
                  actual={`$${(advisor.revenueActual / 1000).toFixed(0)}K`}
                  goal={`$${(advisor.revenueGoal / 1000).toFixed(0)}K`}
                  pct={pct(advisor.revenueActual, advisor.revenueGoal)}
                />
                <GoalProgressBar
                  label="New Households"
                  actual={`${advisor.newHHActual}`}
                  goal={`${advisor.newHHGoal}`}
                  pct={pct(advisor.newHHActual, advisor.newHHGoal)}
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
                  actual={`$${(advisor.fycActual / 1000).toFixed(0)}K`}
                  goal={`$${(advisor.fycGoal / 1000).toFixed(0)}K`}
                  pct={pct(advisor.fycActual, advisor.fycGoal)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="w-72 flex-shrink-0 space-y-4">
          {/* Coaching */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-700">Personalized Coaching</h3>
            </div>
            {individualCoachingAlerts.map((a) => (
              <CoachingAlertCard key={a.id} alert={a} />
            ))}
          </div>

          {/* Historical insights */}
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

          {/* Monthly revenue mini */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Monthly Revenue Breakdown</h3>
            <div className="space-y-1.5">
              {[
                { month: 'Aug', amt: 34200 },
                { month: 'Sep', amt: 29800 },
                { month: 'Oct', amt: 38100 },
                { month: 'Nov (est)', amt: 31000 },
              ].map((row) => (
                <div key={row.month} className="flex items-center gap-2">
                  <span className="w-16 text-xs text-gray-500 flex-shrink-0">{row.month}</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                    <div
                      className="h-1.5 rounded-full"
                      style={{ width: `${(row.amt / 50000) * 100}%`, background: '#003366' }}
                    />
                  </div>
                  <span className="w-14 text-right text-xs font-semibold text-gray-700">${(row.amt / 1000).toFixed(1)}K</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
