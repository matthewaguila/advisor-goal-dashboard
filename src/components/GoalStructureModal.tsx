import { useState } from 'react';
import { X, Sparkles, Info, Plus } from 'lucide-react';

type Cadence = 'Weekly' | 'Monthly' | 'Quarterly';
type CompareTo = 'Firm goal' | 'Team goal' | 'Peer avg' | 'Self';

interface MetricConfig {
  id: string;
  name: string;
  category: 'Growth' | 'Revenue' | 'Activity';
  description: string;
  topQuartile: string;
  targetValue: string;
  targetUnit: string;
  cadence: Cadence;
  compareTo: CompareTo;
  enabled: boolean;
  trendPoints: number[];
}

const defaultMetrics: MetricConfig[] = [
  {
    id: 'aum',
    name: 'Assets Under Management',
    category: 'Growth',
    description: 'AUM · $M target',
    topQuartile: '$32M',
    targetValue: '25',
    targetUnit: '$M',
    cadence: 'Quarterly',
    compareTo: 'Firm goal',
    enabled: true,
    trendPoints: [18, 20, 21, 22, 24, 25, 27],
  },
  {
    id: 'fyc',
    name: 'First Year Commissions',
    category: 'Revenue',
    description: 'FYC · $K per quarter',
    topQuartile: '$240K',
    targetValue: '180',
    targetUnit: '$K',
    cadence: 'Quarterly',
    compareTo: 'Firm goal',
    enabled: true,
    trendPoints: [120, 135, 140, 155, 160, 168, 175],
  },
  {
    id: 'newhh',
    name: 'New Households',
    category: 'Growth',
    description: 'New HH · per quarter',
    topQuartile: '18',
    targetValue: '12',
    targetUnit: 'per',
    cadence: 'Quarterly',
    compareTo: 'Firm goal',
    enabled: true,
    trendPoints: [7, 8, 9, 9, 10, 11, 12],
  },
  {
    id: 'meetings',
    name: 'Meetings Kept',
    category: 'Activity',
    description: 'Meetings Kept · % of scheduled',
    topQuartile: '84%',
    targetValue: '75',
    targetUnit: '%',
    cadence: 'Weekly',
    compareTo: 'Firm goal',
    enabled: true,
    trendPoints: [65, 68, 70, 71, 72, 73, 74],
  },
];

const CADENCES: Cadence[] = ['Weekly', 'Monthly', 'Quarterly'];
const COMPARE_OPTIONS: CompareTo[] = ['Firm goal', 'Team goal', 'Peer avg', 'Self'];

const categoryStyle: Record<MetricConfig['category'], string> = {
  Growth: 'bg-blue-50 text-blue-700 border border-blue-200',
  Revenue: 'bg-green-50 text-green-700 border border-green-200',
  Activity: 'bg-purple-50 text-purple-700 border border-purple-200',
};

function Sparkline({ points }: { points: number[] }) {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const w = 80;
  const h = 36;
  const coords = points.map((v, i) => {
    const x = (i / (points.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 6) - 3;
    return [x, y] as [number, number];
  });
  const pathD = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
  const areaD = `${pathD} L${w},${h} L0,${h}Z`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="flex-shrink-0">
      <path d={areaD} fill="rgba(147,197,253,0.25)" />
      <path d={pathD} stroke="#93C5FD" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface Props {
  onClose: () => void;
}

export default function GoalStructureModal({ onClose }: Props) {
  const [metrics, setMetrics] = useState<MetricConfig[]>(defaultMetrics);
  const [globalCadence, setGlobalCadence] = useState<Cadence | null>(null);
  const [globalCompare, setGlobalCompare] = useState<CompareTo | null>(null);

  const selectedCount = metrics.filter((m) => m.enabled).length;

  function updateMetric<K extends keyof MetricConfig>(id: string, key: K, value: MetricConfig[K]) {
    setMetrics((prev) => prev.map((m) => (m.id === id ? { ...m, [key]: value } : m)));
  }

  function applyGlobalCadence() {
    if (globalCadence) setMetrics((prev) => prev.map((m) => ({ ...m, cadence: globalCadence })));
  }

  function applyGlobalCompare() {
    if (globalCompare) setMetrics((prev) => prev.map((m) => ({ ...m, compareTo: globalCompare })));
  }

  const enabledMetrics = metrics.filter((m) => m.enabled);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto py-8 px-4" style={{ background: 'rgba(0,0,0,0.5)' }}>
      <div className="w-full max-w-3xl rounded-xl overflow-hidden shadow-2xl bg-white" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="p-6 pb-5" style={{ background: '#003366' }}>
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'rgba(255,255,255,0.15)' }}>
                <Sparkles size={16} className="text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white leading-snug">Your suggested goal structure</h2>
                <p className="text-sm text-blue-200 mt-1 leading-relaxed max-w-xl">
                  These goals were calibrated from Northwood Mutual advisors who hit 110% of revenue plan over the last 4 quarters. Targets, cadence, and comparisons are pre-set — adjust any value below or add metrics from your firm's library.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0 ml-4">
              <span className="text-xs font-semibold text-white bg-white/20 px-3 py-1 rounded-full">
                {selectedCount} metrics selected
              </span>
              <button className="flex items-center gap-1.5 text-xs text-blue-200 border border-blue-300/40 rounded-full px-3 py-1 hover:bg-white/10 transition-colors">
                <Info size={12} /> How we picked these
              </button>
              <button onClick={onClose} className="text-blue-200 hover:text-white transition-colors ml-1 p-1">
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-4 gap-4 mt-4 pt-4 border-t border-white/20">
            {[
              { label: 'CALIBRATION COHORT', value: '142 advisors · 4 quarters' },
              { label: 'FIRM BENCHMARK', value: 'Northwood Mutual · Q2 2026' },
              { label: 'CONFIDENCE', value: '↗ High — predictive of FYC' },
              { label: 'LAST REFRESHED', value: 'May 13, 2026' },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-xs font-semibold text-blue-300 uppercase tracking-wide">{label}</p>
                <p className="text-xs text-white mt-0.5">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 bg-gray-50 space-y-4">
          {/* Section header + bulk actions */}
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-semibold" style={{ color: '#003366' }}>Performance metrics</p>
              <p className="text-xs text-gray-500 mt-0.5">Each selected metric tracks its target on the cadence and comparison you choose below.</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <div className="flex items-center gap-1">
                <select
                  value={globalCadence ?? ''}
                  onChange={(e) => setGlobalCadence(e.target.value as Cadence)}
                  className="text-xs border border-gray-200 rounded px-2 py-1.5 text-gray-600 bg-white"
                >
                  <option value="">Pick cadence</option>
                  {CADENCES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <button
                  onClick={applyGlobalCadence}
                  disabled={!globalCadence}
                  className="text-xs px-3 py-1.5 rounded border font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                >
                  Apply cadence to all
                </button>
              </div>
              <div className="flex items-center gap-1">
                <select
                  value={globalCompare ?? ''}
                  onChange={(e) => setGlobalCompare(e.target.value as CompareTo)}
                  className="text-xs border border-gray-200 rounded px-2 py-1.5 text-gray-600 bg-white"
                >
                  <option value="">Pick comparison</option>
                  {COMPARE_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <button
                  onClick={applyGlobalCompare}
                  disabled={!globalCompare}
                  className="text-xs px-3 py-1.5 rounded border font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                >
                  Apply compare to all
                </button>
              </div>
            </div>
          </div>

          {/* Metric cards */}
          {metrics.map((metric) => (
            <div
              key={metric.id}
              className={`bg-white rounded-lg border-2 transition-colors ${metric.enabled ? 'border-blue-300' : 'border-gray-200 opacity-60'}`}
            >
              {/* Card top */}
              <div className="p-4 flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={metric.enabled}
                  onChange={(e) => updateMetric(metric.id, 'enabled', e.target.checked)}
                  className="mt-1 w-4 h-4 rounded accent-blue-700 flex-shrink-0 cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold" style={{ color: '#003366' }}>{metric.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryStyle[metric.category]}`}>
                      {metric.category}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-blue-50 text-blue-600 border border-blue-200 flex items-center gap-1">
                      <Sparkles size={10} /> Suggested
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{metric.description}</p>
                  <p className="text-xs text-gray-400 mt-0.5">Top quartile: {metric.topQuartile}</p>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="text-center">
                    <p className="text-xs text-gray-400 mb-1.5">Firm 7-quarter trend</p>
                    <Sparkline points={metric.trendPoints} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Your target</p>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={metric.targetValue}
                        onChange={(e) => updateMetric(metric.id, 'targetValue', e.target.value)}
                        disabled={!metric.enabled}
                        className="w-16 border border-gray-200 rounded px-2 py-1 text-sm font-semibold text-gray-800 text-center focus:outline-none focus:border-blue-400 disabled:bg-gray-50"
                      />
                      <span className="text-xs text-gray-500">{metric.targetUnit}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card footer: cadence + compare */}
              <div className="px-4 py-3 border-t border-gray-100 flex items-center gap-6">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide w-16 flex-shrink-0">Cadence</span>
                <div className="flex gap-1">
                  {CADENCES.map((c) => (
                    <button
                      key={c}
                      onClick={() => updateMetric(metric.id, 'cadence', c)}
                      disabled={!metric.enabled}
                      className={`px-3 py-1 text-xs font-medium rounded border transition-colors disabled:cursor-not-allowed ${
                        metric.cadence === c
                          ? 'text-white border-transparent'
                          : 'text-gray-600 border-gray-200 hover:bg-gray-50'
                      }`}
                      style={metric.cadence === c ? { background: '#003366', borderColor: '#003366' } : {}}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide ml-4 flex-shrink-0">Compare to</span>
                <div className="flex gap-1">
                  {COMPARE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => updateMetric(metric.id, 'compareTo', opt)}
                      disabled={!metric.enabled}
                      className={`px-3 py-1 text-xs font-medium rounded border transition-colors disabled:cursor-not-allowed ${
                        metric.compareTo === opt
                          ? 'text-white border-transparent'
                          : 'text-gray-600 border-gray-200 hover:bg-gray-50'
                      }`}
                      style={metric.compareTo === opt ? { background: '#003366', borderColor: '#003366' } : {}}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Add custom metric */}
          <button className="w-full py-3.5 border-2 border-dashed border-blue-300 rounded-lg text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
            <Plus size={15} /> Add custom metric — browse 12+ firm metrics
          </button>

          {/* Goal preview footer */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between gap-4">
            <p className="text-xs text-gray-600 max-w-xs">
              <span className="font-semibold">{selectedCount} goals</span> will appear on your dashboard. Goals tied to FYC compensation are auto-flagged.
            </p>
            <div className="flex items-center gap-2 flex-wrap justify-end">
              <span className="text-xs font-semibold text-gray-500">Goal preview</span>
              {enabledMetrics.map((m) => (
                <span key={m.id} className="text-xs px-2.5 py-1 rounded-md font-medium" style={{ background: '#EEF2FF', color: '#3730A3' }}>
                  {m.id === 'aum' ? 'AUM' : m.id === 'fyc' ? 'FYC' : m.id === 'newhh' ? 'New HH' : 'Meetings Kept'} · {m.targetValue}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 bg-white border-t border-gray-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            Back
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 text-sm font-semibold text-white rounded-md flex items-center gap-2 transition-colors hover:opacity-90"
            style={{ background: '#003366' }}
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
}
