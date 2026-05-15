interface GoalProgressBarProps {
  label: string;
  actual: number | string;
  goal: number | string;
  pct: number;
  unit?: string;
  showValues?: boolean;
}

function getBarColor(pct: number): string {
  if (pct >= 95) return 'bg-green-600';
  if (pct >= 80) return 'bg-amber-500';
  return 'bg-red-600';
}

function getTextColor(pct: number): string {
  if (pct >= 95) return 'text-green-700';
  if (pct >= 80) return 'text-amber-600';
  return 'text-red-600';
}

export default function GoalProgressBar({ label, actual, goal, pct, unit = '', showValues = true }: GoalProgressBarProps) {
  const clampedPct = Math.min(pct, 100);
  return (
    <div className="mb-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-gray-600 font-medium">{label}</span>
        {showValues && (
          <span className="text-sm text-gray-500">
            <span className={`font-semibold ${getTextColor(pct)}`}>{actual}{unit}</span>
            <span className="text-gray-400 mx-1">/</span>
            <span>{goal}{unit} goal</span>
          </span>
        )}
        <span className={`text-sm font-bold ml-2 ${getTextColor(pct)}`}>{pct.toFixed(0)}%</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2.5">
        <div
          className={`h-2.5 rounded-full transition-all ${getBarColor(pct)}`}
          style={{ width: `${clampedPct}%` }}
        />
      </div>
    </div>
  );
}
