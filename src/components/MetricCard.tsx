import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import GoalProgressBar from './GoalProgressBar';

interface MetricCardProps {
  title: string;
  actual: string;
  goal: string;
  pct: number;
  trend?: number;
  prefix?: string;
  suffix?: string;
}

function getStatusConfig(pct: number) {
  if (pct >= 95) return { badge: 'On Track', badgeCls: 'bg-green-100 text-green-800', border: 'border-green-200' };
  if (pct >= 80) return { badge: 'Near Miss', badgeCls: 'bg-amber-100 text-amber-800', border: 'border-amber-200' };
  return { badge: 'Behind', badgeCls: 'bg-red-100 text-red-800', border: 'border-red-200' };
}

export default function MetricCard({ title, actual, goal, pct, trend, prefix = '', suffix = '' }: MetricCardProps) {
  const { badge, badgeCls, border } = getStatusConfig(pct);
  return (
    <div className={`bg-white rounded-lg border ${border} shadow-sm p-4 flex flex-col gap-2`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{title}</span>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badgeCls}`}>{badge}</span>
      </div>
      <div className="flex items-end gap-2">
        <span className="text-3xl font-bold text-gray-900">{prefix}{actual}{suffix}</span>
        {trend !== undefined && (
          <span className={`flex items-center text-sm mb-1 ${trend > 0 ? 'text-green-600' : trend < 0 ? 'text-red-500' : 'text-gray-400'}`}>
            {trend > 0 ? <TrendingUp size={14} className="mr-0.5" /> : trend < 0 ? <TrendingDown size={14} className="mr-0.5" /> : <Minus size={14} className="mr-0.5" />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-xs text-gray-400">Goal: {prefix}{goal}{suffix}</p>
      <GoalProgressBar label="" actual={`${prefix}${actual}${suffix}`} goal={`${prefix}${goal}${suffix}`} pct={pct} showValues={false} />
    </div>
  );
}
