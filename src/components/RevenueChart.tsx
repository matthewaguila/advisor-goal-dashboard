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
import type { MonthlyRevenue } from '../data/mockData';
import WidgetCard from './WidgetCard';

interface RevenueChartProps {
  data: MonthlyRevenue[];
  title?: string;
}

function formatRevenue(v: number) {
  if (!v && v !== 0) return '';
  if (v >= 1000000) return `$${(v / 1000000).toFixed(1)}M`;
  if (v >= 1000) return `$${(v / 1000).toFixed(0)}K`;
  return `$${v}`;
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string; color: string }[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="lw-widget-card" style={{ padding: '0.75rem', fontSize: 'var(--lt-type-font-size-175)' }}>
        <p style={{ fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-content-default)', marginBottom: '0.5rem' }}>{label}</p>
        {payload.map((entry) => (
          entry.value != null && (
            <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span style={{ width: '0.625rem', height: '0.625rem', borderRadius: '50%', flexShrink: 0, background: entry.color }} />
              <span style={{ color: 'var(--lt-color-content-secondary)' }}>{entry.name}:</span>
              <span style={{ fontWeight: 600, color: 'var(--lt-color-content-default)' }}>{formatRevenue(entry.value)}</span>
            </div>
          )
        ))}
      </div>
    );
  }
  return null;
};

export default function RevenueChart({ data, title = 'Revenue Trend' }: RevenueChartProps) {
  return (
    <WidgetCard title={title}>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data} margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e9f1" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#5c697f' }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={formatRevenue} tick={{ fontSize: 11, fill: '#5c697f' }} axisLine={false} tickLine={false} width={52} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12, color: '#5c697f' }} />
          <Line
            type="monotone"
            dataKey="actual"
            name="Actual Revenue"
            stroke="#3157e1"
            strokeWidth={2.5}
            dot={{ r: 3, fill: '#3157e1' }}
            connectNulls={false}
          />
          <Line
            type="monotone"
            dataKey="goal"
            name="Firm Goal"
            stroke="#9ba7bc"
            strokeWidth={2}
            strokeDasharray="5 4"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="priorYear"
            name="Prior Year"
            stroke="#c5cedd"
            strokeWidth={1.5}
            strokeDasharray="3 3"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </WidgetCard>
  );
}
