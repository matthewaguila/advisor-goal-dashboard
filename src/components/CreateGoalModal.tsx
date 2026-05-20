import { useState, useEffect } from 'react';
import { X, ChevronDown, ChevronUp, Target, Activity, Sliders } from 'lucide-react';
import { advisorData, staffData } from '../data/mockData';

type Category = 'sales' | 'activity' | 'custom';
type Level = 'firm' | 'individual';
type Role = 'advisor' | 'staff';
type Unit = '$' | 'count';

const SALES_FIRM_METRICS = [
  'Total Revenue (P&L)',
  'GDC – Gross Dealer Concession',
  'FYC – First Year Commission',
  'Total AUM $',
  'Total Insurance Premium $',
];
const SALES_SHARED_METRICS = ['# New NM Clients', 'New AUM $', 'New Premium $'];
const ACTIVITY_METRICS = [
  'New Households (HH)',
  'Qualified Suspects (QS)',
  '# Referrals',
  '# Fact-Finders (FF)',
  '# Meetings',
  '# Opens',
  '# Closes',
];

const TIMEFRAME_LABELS: Record<string, string> = {
  annual: 'Annual',
  quarterly: 'Quarterly',
  monthly: 'Monthly',
  weekly: 'Weekly',
};

function fmt(val: string): string {
  const n = parseFloat(val);
  if (isNaN(n)) return '';
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${Math.round(n / 1_000)}K`;
  return `$${n}`;
}

interface SubTargetRowProps {
  label: string;
  suggested: string;
  value: string;
  onChange: (v: string) => void;
  minValue: string;
  onMinChange: (v: string) => void;
  unit: Unit;
  open: boolean;
  onToggle: () => void;
}

function SubTargetRow({ label, suggested, value, onChange, minValue, onMinChange, unit, open, onToggle }: SubTargetRowProps) {
  const suggestedMin = suggested ? String(Math.round(parseFloat(suggested) * 0.9)) : '';
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-2.5 bg-gray-50 hover:bg-gray-100 transition-colors text-sm"
      >
        <span className="font-medium text-gray-700">{label} target</span>
        <div className="flex items-center gap-2">
          {suggested && !open && (
            <span className="text-xs text-gray-400">
              Suggested: {unit === '$' ? fmt(suggested) : suggested}
            </span>
          )}
          {open ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
        </div>
      </button>
      {open && (
        <div className="px-4 py-3 space-y-3">
          {/* Target */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Target</p>
            {suggested && (
              <p className="text-xs text-gray-400">
                Suggested: {unit === '$' ? fmt(suggested) : suggested}
                <button
                  type="button"
                  className="ml-2 text-blue-600 hover:underline"
                  onClick={() => onChange(suggested)}
                >
                  Use this
                </button>
              </p>
            )}
            <div className="flex items-center gap-2">
              {unit === '$' && <span className="text-sm text-gray-500">$</span>}
              <input
                type="number"
                min="0"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={suggested || '0'}
                className="flex-1 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
              />
              {unit === 'count' && <span className="text-xs text-gray-400 w-12">count</span>}
            </div>
          </div>
          {/* Minimum Target */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Minimum Target</p>
            {suggestedMin && (
              <p className="text-xs text-gray-400">
                Suggested: {unit === '$' ? fmt(suggestedMin) : suggestedMin}
                <button
                  type="button"
                  className="ml-2 text-blue-600 hover:underline"
                  onClick={() => onMinChange(suggestedMin)}
                >
                  Use this
                </button>
              </p>
            )}
            <div className="flex items-center gap-2">
              {unit === '$' && <span className="text-sm text-gray-500">$</span>}
              <input
                type="number"
                min="0"
                value={minValue}
                onChange={(e) => onMinChange(e.target.value)}
                placeholder={suggestedMin || '0'}
                className="flex-1 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
              />
              {unit === 'count' && <span className="text-xs text-gray-400 w-12">count</span>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface Props {
  open?: boolean;
  onClose: () => void;
}

export default function CreateGoalModal({ open = true, onClose }: Props) {
  if (!open) return null;
  const [category, setCategory] = useState<Category>('sales');
  const [level, setLevel] = useState<Level>('firm');
  const [role, setRole] = useState<Role>('advisor');
  const [selectedAdvisorId, setSelectedAdvisorId] = useState('');
  const [selectedMetric, setSelectedMetric] = useState('');
  const [customName, setCustomName] = useState('');
  const [unit, setUnit] = useState<Unit>('count');
  const [annualTarget, setAnnualTarget] = useState('');
  const [minTarget, setMinTarget] = useState('');
  const [quarterlyTarget, setQuarterlyTarget] = useState('');
  const [quarterlyMinTarget, setQuarterlyMinTarget] = useState('');
  const [monthlyTarget, setMonthlyTarget] = useState('');
  const [monthlyMinTarget, setMonthlyMinTarget] = useState('');
  const [weeklyTarget, setWeeklyTarget] = useState('');
  const [weeklyMinTarget, setWeeklyMinTarget] = useState('');
  const [openQuarterly, setOpenQuarterly] = useState(false);
  const [openMonthly, setOpenMonthly] = useState(false);
  const [openWeekly, setOpenWeekly] = useState(false);

  const annual = parseFloat(annualTarget) || 0;
  const suggestedQ = annual > 0 ? String(Math.round(annual / 4)) : '';
  const suggestedM = annual > 0 ? String(Math.round(annual / 12)) : '';
  const suggestedW = annual > 0 ? String(Math.round(annual / 52)) : '';

  // Reset metric when category changes
  useEffect(() => { setSelectedMetric(''); }, [category]);
  // Reset advisor when level changes
  useEffect(() => { setSelectedAdvisorId(''); }, [level]);

  const availableMetrics =
    category === 'sales'
      ? level === 'firm'
        ? [...SALES_FIRM_METRICS, ...SALES_SHARED_METRICS]
        : SALES_SHARED_METRICS
      : category === 'activity'
      ? ACTIVITY_METRICS
      : [];

  const people = role === 'advisor'
    ? advisorData.map((a) => ({ id: a.id, name: a.name, title: a.title }))
    : staffData.map((s) => ({ id: s.id, name: s.name, title: s.role }));

  const canSubmit =
    (category !== 'custom' ? selectedMetric : customName.trim().length > 0) &&
    annualTarget.trim().length > 0 &&
    (level === 'firm' || selectedAdvisorId.length > 0);

  const categoryCards: { id: Category; label: string; desc: string; icon: React.ReactNode; color: string }[] = [
    {
      id: 'sales',
      label: 'Sales',
      desc: 'Revenue, AUM, FYC, GDC, new clients, premium targets',
      icon: <Target size={18} />,
      color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    },
    {
      id: 'activity',
      label: 'Activity',
      desc: 'Households, referrals, fact-finders, meetings, opens/closes',
      icon: <Activity size={18} />,
      color: 'text-blue-700 bg-blue-50 border-blue-200',
    },
    {
      id: 'custom',
      label: 'Custom',
      desc: 'Define your own metric name, unit, and targets',
      icon: <Sliders size={18} />,
      color: 'text-purple-700 bg-purple-50 border-purple-200',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto py-8 px-4"
      style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl overflow-hidden shadow-2xl bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex items-start justify-between" style={{ background: '#003366' }}>
          <div>
            <h2 className="text-lg font-bold text-white">Create Goal</h2>
            <p className="text-sm text-blue-200 mt-0.5">Set targets at the firm or individual level</p>
          </div>
          <button onClick={onClose} className="text-blue-200 hover:text-white transition-colors p-1">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6 bg-gray-50">
          {/* ── Category ────────────────────────────────────────────────── */}
          <fieldset>
            <legend className="text-sm font-semibold text-gray-700 mb-3">Goal Category</legend>
            <div className="grid grid-cols-3 gap-3">
              {categoryCards.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={`text-left p-3 rounded-lg border-2 transition-all ${
                    category === c.id
                      ? 'border-transparent shadow-sm ' + c.color
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className={`mb-1 ${category === c.id ? '' : 'text-gray-500'}`}>{c.icon}</div>
                  <p className={`text-sm font-semibold ${category === c.id ? '' : 'text-gray-700'}`}>{c.label}</p>
                  <p className={`text-xs mt-0.5 leading-relaxed ${category === c.id ? 'opacity-80' : 'text-gray-400'}`}>
                    {c.desc}
                  </p>
                </button>
              ))}
            </div>
          </fieldset>

          {/* ── Level + Role ─────────────────────────────────────────────── */}
          <div className="grid grid-cols-2 gap-4">
            <fieldset>
              <legend className="text-sm font-semibold text-gray-700 mb-2">Level</legend>
              <div className="flex gap-2">
                {(['firm', 'individual'] as Level[]).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLevel(l)}
                    className={`flex-1 py-2 text-sm font-medium rounded-md border transition-colors capitalize ${
                      level === l
                        ? 'text-white border-transparent'
                        : 'text-gray-600 border-gray-200 bg-white hover:bg-gray-50'
                    }`}
                    style={level === l ? { background: '#003366' } : {}}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </fieldset>

            {level === 'individual' && (
              <fieldset>
                <legend className="text-sm font-semibold text-gray-700 mb-2">Role</legend>
                <div className="flex gap-2">
                  {(['advisor', 'staff'] as Role[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`flex-1 py-2 text-sm font-medium rounded-md border transition-colors capitalize ${
                        role === r
                          ? 'text-white border-transparent'
                          : 'text-gray-600 border-gray-200 bg-white hover:bg-gray-50'
                      }`}
                      style={role === r ? { background: '#003366' } : {}}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}
          </div>

          {/* ── Person selector ──────────────────────────────────────────── */}
          {level === 'individual' && (
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Select {role === 'advisor' ? 'Advisor' : 'Staff Member'}
              </label>
              <select
                value={selectedAdvisorId}
                onChange={(e) => setSelectedAdvisorId(e.target.value)}
                className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm text-gray-700 bg-white focus:outline-none focus:border-blue-400"
              >
                <option value="">— Select a person —</option>
                {people.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} · {p.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* ── Metric selection / custom name ───────────────────────────── */}
          {category !== 'custom' ? (
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">Goal Metric</label>
              <div className="grid grid-cols-2 gap-2">
                {availableMetrics.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSelectedMetric(m)}
                    className={`text-left px-3 py-2.5 rounded-md border text-sm transition-colors ${
                      selectedMetric === m
                        ? 'text-white border-transparent'
                        : 'text-gray-700 border-gray-200 bg-white hover:border-gray-300'
                    }`}
                    style={selectedMetric === m ? { background: '#003366' } : {}}
                  >
                    {m}
                    {SALES_FIRM_METRICS.includes(m) && level === 'firm' && (
                      <span className="ml-1.5 text-xs opacity-60">(firm only)</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1.5">Goal Name</label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. Client Satisfaction Score"
                  className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-2">Target Unit</label>
                <div className="flex gap-2">
                  {(['$', 'count'] as Unit[]).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      className={`px-4 py-2 text-sm font-medium rounded-md border transition-colors ${
                        unit === u
                          ? 'text-white border-transparent'
                          : 'text-gray-600 border-gray-200 bg-white hover:bg-gray-50'
                      }`}
                      style={unit === u ? { background: '#003366' } : {}}
                    >
                      {u === '$' ? '$ Dollar amount' : '# Numeric count'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── Targets ──────────────────────────────────────────────────── */}
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-3">Targets</label>
            <div className="space-y-3">
              {/* Annual (always visible) */}
              <div className="bg-white border-2 border-blue-200 rounded-lg p-4">
                <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide mb-2">Annual Target (required)</p>
                <div className="flex items-center gap-3">
                  {(category === 'custom' ? unit === '$' : selectedMetric.includes('$') || selectedMetric.toLowerCase().includes('aum') || selectedMetric.toLowerCase().includes('revenue') || selectedMetric.toLowerCase().includes('gdc') || selectedMetric.toLowerCase().includes('fyc') || selectedMetric.toLowerCase().includes('premium') || selectedMetric.toLowerCase().includes('commission') || selectedMetric.toLowerCase().includes('concession')) && (
                    <span className="text-sm text-gray-500 font-medium">$</span>
                  )}
                  <input
                    type="number"
                    min="0"
                    value={annualTarget}
                    onChange={(e) => setAnnualTarget(e.target.value)}
                    placeholder="Enter annual target"
                    className="flex-1 border border-gray-200 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400"
                  />
                </div>
              </div>

              {/* Minimum target */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Minimum Target</p>
                <p className="text-xs text-gray-400 mb-2">The floor — performance below this is always flagged "Behind"</p>
                <input
                  type="number"
                  min="0"
                  value={minTarget}
                  onChange={(e) => setMinTarget(e.target.value)}
                  placeholder={annual > 0 ? String(Math.round(annual * 0.9)) : 'Enter minimum target'}
                  className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400"
                />
              </div>

              {/* Sub-period breakdowns */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Optional Breakdowns
                  {annual > 0 && <span className="ml-1 font-normal normal-case text-gray-400">(suggested amounts pre-filled from annual)</span>}
                </p>
                {(
                  [
                    { key: 'quarterly', label: TIMEFRAME_LABELS.quarterly, suggested: suggestedQ, value: quarterlyTarget, onChange: setQuarterlyTarget, minValue: quarterlyMinTarget, onMinChange: setQuarterlyMinTarget, open: openQuarterly, onToggle: () => setOpenQuarterly((v) => !v) },
                    { key: 'monthly', label: TIMEFRAME_LABELS.monthly, suggested: suggestedM, value: monthlyTarget, onChange: setMonthlyTarget, minValue: monthlyMinTarget, onMinChange: setMonthlyMinTarget, open: openMonthly, onToggle: () => setOpenMonthly((v) => !v) },
                    { key: 'weekly', label: TIMEFRAME_LABELS.weekly, suggested: suggestedW, value: weeklyTarget, onChange: setWeeklyTarget, minValue: weeklyMinTarget, onMinChange: setWeeklyMinTarget, open: openWeekly, onToggle: () => setOpenWeekly((v) => !v) },
                  ] as const
                ).map((row) => (
                  <SubTargetRow
                    key={row.key}
                    label={row.label}
                    suggested={row.suggested}
                    value={row.value}
                    onChange={row.onChange}
                    minValue={row.minValue}
                    onMinChange={row.onMinChange}
                    unit={category === 'custom' ? unit : (selectedMetric.includes('$') || selectedMetric.toLowerCase().includes('aum') || selectedMetric.toLowerCase().includes('revenue') || selectedMetric.toLowerCase().includes('gdc') || selectedMetric.toLowerCase().includes('fyc') || selectedMetric.toLowerCase().includes('premium') ? '$' : 'count')}
                    open={row.open}
                    onToggle={row.onToggle}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t border-gray-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!canSubmit}
            onClick={onClose}
            className="px-6 py-2 text-sm font-semibold text-white rounded-md transition-colors hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: '#003366' }}
          >
            Save Goal
          </button>
        </div>
      </div>
    </div>
  );
}
