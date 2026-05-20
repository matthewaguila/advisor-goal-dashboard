import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Pencil, Plus } from 'lucide-react';
import GoalProgressBar from '../components/GoalProgressBar';
import CreateGoalModal from '../components/CreateGoalModal';
import { advisorData, managerGoals, staffData } from '../data/mockData';
import type { GoalCategory, GoalRole, ManagerGoal } from '../data/mockData';

type Timeframe = 'ytd' | 'weekly' | 'monthly' | 'quarterly' | 'annual' | 'awards';
type LevelFilter = 'all' | 'firm' | 'individual';
type StatusTone = 'on-track' | 'near-miss' | 'behind';

type MetricKey = 'New Clients' | 'Premium' | 'New AUM' | 'New HH' | 'Meetings' | 'Referrals';

interface MetricDefinition {
  key: MetricKey;
  label: string;
  unit: ManagerGoal['unit'];
}

interface PersonRow {
  id: string;
  name: string;
  role: GoalRole;
  title: string;
  metrics: Partial<Record<MetricKey, ManagerGoal>>;
}

const BRAND_NAVY = '#003366';

const TIMEFRAME_OPTIONS: { value: Timeframe; label: string }[] = [
  { value: 'ytd', label: 'YTD' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'annual', label: 'Annual' },
  { value: 'awards', label: 'Awards Year' },
];

const GOAL_TYPE_OPTIONS: { value: GoalCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'sales', label: 'Sales' },
  { value: 'activity', label: 'Activity' },
  { value: 'custom', label: 'Custom' },
];

const LEVEL_OPTIONS: { value: LevelFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'firm', label: 'Firm' },
  { value: 'individual', label: 'Individual' },
];

const ROLE_OPTIONS: { value: GoalRole | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'advisor', label: 'Advisor' },
  { value: 'staff', label: 'Staff' },
];

const TABLE_METRICS: MetricDefinition[] = [
  { key: 'New Clients', label: 'New Clients', unit: 'number' },
  { key: 'Premium', label: 'Premium', unit: 'dollar' },
  { key: 'New AUM', label: 'New AUM', unit: 'dollar' },
  { key: 'New HH', label: 'New HH', unit: 'number' },
  { key: 'Meetings', label: 'Meetings', unit: 'number' },
  { key: 'Referrals', label: 'Referrals', unit: 'number' },
];

const FUNNEL_STEPS: { key: string; label: string }[] = [
  { key: 'Referrals', label: 'Referrals' },
  { key: 'FF Meetings', label: 'Fact Finder Meetings' },
  { key: 'Meetings', label: 'Meetings Held' },
  { key: 'Opens', label: 'Opens' },
  { key: 'Closes', label: 'Closes' },
];

const ROLE_DEFINITIONS = [
  { key: 'mfr', label: 'Managing Financial Representative' },
  { key: 'fr', label: 'Financial Representative' },
  { key: 'afr', label: 'Associate Financial Representative' },
  { key: 'field-staff', label: 'Field Staff' },
];

interface RoleGoal {
  id: string;
  roleKey: string;
  metricName: string;
  annualTarget: number;
  minTarget: number;
  ytdActual: number;
  unit: 'dollar' | 'number';
}

const ROLE_GOALS: RoleGoal[] = [
  { id: 'rg-1', roleKey: 'mfr', metricName: 'Total Revenue', annualTarget: 500000, minTarget: 400000, ytdActual: 380000, unit: 'dollar' },
  { id: 'rg-2', roleKey: 'mfr', metricName: 'New Clients', annualTarget: 30, minTarget: 24, ytdActual: 26, unit: 'number' },
  { id: 'rg-3', roleKey: 'fr', metricName: 'Total Revenue', annualTarget: 200000, minTarget: 160000, ytdActual: 175000, unit: 'dollar' },
  { id: 'rg-4', roleKey: 'fr', metricName: 'New Households', annualTarget: 20, minTarget: 16, ytdActual: 14, unit: 'number' },
  { id: 'rg-5', roleKey: 'afr', metricName: 'New Clients', annualTarget: 12, minTarget: 9, ytdActual: 8, unit: 'number' },
  { id: 'rg-6', roleKey: 'afr', metricName: 'Meetings', annualTarget: 80, minTarget: 64, ytdActual: 55, unit: 'number' },
  { id: 'rg-7', roleKey: 'field-staff', metricName: 'Client Contacts', annualTarget: 400, minTarget: 320, ytdActual: 310, unit: 'number' },
];

function fmt(n: number, unit: 'dollar' | 'number' | 'percent'): string {
  if (unit === 'percent') return `${Math.round(n)}%`;
  if (unit === 'number') return n.toLocaleString();
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${Math.round(n / 1_000)}K`;
  return `$${Math.round(n).toLocaleString()}`;
}

function pct(actual: number, goal: number): number {
  if (!goal) return 0;
  return Math.round((actual / goal) * 100);
}

function getTarget(g: ManagerGoal, tf: Timeframe): number {
  if (tf === 'weekly') return g.weeklyTarget;
  if (tf === 'monthly') return g.monthlyTarget;
  if (tf === 'quarterly') return g.quarterlyTarget;
  return g.annualTarget;
}

function getActual(g: ManagerGoal, tf: Timeframe): number {
  if (tf === 'weekly') return Math.round(g.ytdActual / 43);
  if (tf === 'monthly') return Math.round(g.ytdActual / 10);
  if (tf === 'quarterly') return Math.round(g.ytdActual / 4);
  return g.ytdActual;
}

function timeframeLabel(tf: Timeframe): string {
  if (tf === 'ytd') return 'YTD';
  if (tf === 'weekly') return 'Weekly';
  if (tf === 'monthly') return 'Monthly';
  if (tf === 'quarterly') return 'Quarterly';
  if (tf === 'annual') return 'Annual';
  return 'Awards Year';
}

function getStatusTone(value: number): StatusTone {
  if (value >= 95) return 'on-track';
  if (value >= 80) return 'near-miss';
  return 'behind';
}

function getStatusConfig(value: number) {
  const tone = getStatusTone(value);

  if (tone === 'on-track') {
    return {
      label: 'On Track',
      badgeClass: 'bg-green-100 text-green-700',
      barClass: 'bg-green-600',
      dotClass: 'bg-green-600',
      textClass: 'text-green-700',
    };
  }

  if (tone === 'near-miss') {
    return {
      label: 'Near Miss',
      badgeClass: 'bg-amber-100 text-amber-700',
      barClass: 'bg-amber-500',
      dotClass: 'bg-amber-500',
      textClass: 'text-amber-700',
    };
  }

  return {
    label: 'Behind',
    badgeClass: 'bg-red-100 text-red-700',
    barClass: 'bg-red-600',
    dotClass: 'bg-red-600',
    textClass: 'text-red-700',
  };
}

function PillButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
        active ? 'border-transparent text-white' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
      }`}
      style={active ? { background: BRAND_NAVY } : undefined}
    >
      {label}
    </button>
  );
}

function FilterGroup<T extends string>({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  selected: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <PillButton
            key={option.value}
            active={selected === option.value}
            label={option.label}
            onClick={() => onChange(option.value)}
          />
        ))}
      </div>
    </div>
  );
}

function GoalCard({
  goal,
  timeframe,
  onEdit,
}: {
  goal: ManagerGoal;
  timeframe: Timeframe;
  onEdit: () => void;
}) {
  const target = getTarget(goal, timeframe);
  const actual = getActual(goal, timeframe);
  const progress = pct(actual, target);
  const status = getStatusConfig(progress);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold text-gray-900">{goal.metricName}</h4>
          <p className="mt-1 text-xs text-gray-500">{goal.shortName}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="rounded-md border border-gray-200 p-1.5 text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-700"
            aria-label={`Edit ${goal.metricName}`}
          >
            <Pencil size={14} />
          </button>
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${status.badgeClass}`}>
            {status.label}
          </span>
        </div>
      </div>

      <div className="mb-2 h-2 rounded-full bg-gray-100">
        <div
          className={`h-2 rounded-full ${status.barClass}`}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <p className={`mb-4 text-xs font-semibold ${status.textClass}`}>{progress}% of target</p>

      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-2xl font-bold text-gray-900">{fmt(actual, goal.unit)}</p>
          <p className="text-xs text-gray-500">{timeframeLabel(timeframe)}</p>
        </div>
        <div className="text-right text-xs text-gray-500">
          <p>Target: {fmt(target, goal.unit)}</p>
          <p>Minimum: {fmt(goal.minTarget, goal.unit)}</p>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  badge,
  badgeClass,
}: {
  label: string;
  value: string;
  badge?: string;
  badgeClass?: string;
}) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-gray-600">{label}</p>
        {badge ? <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${badgeClass}`}>{badge}</span> : null}
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function SectionHeader({
  title,
  isOpen,
  onToggle,
  action,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  action: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-200 px-5 py-4">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center gap-2 text-left"
      >
        {isOpen ? <ChevronUp size={18} className="text-gray-500" /> : <ChevronDown size={18} className="text-gray-500" />}
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      </button>
      {action}
    </div>
  );
}

function SectionActionButton({
  label,
  icon,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
    >
      {icon}
      {label}
    </button>
  );
}

function SubsectionHeader({ title, onEdit }: { title: string; onEdit: () => void }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h3 className="text-sm font-semibold text-gray-600">{title}</h3>
      <button
        type="button"
        onClick={onEdit}
        className="rounded-md border border-gray-200 p-1.5 text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-700"
        aria-label={`Edit ${title}`}
      >
        <Pencil size={14} />
      </button>
    </div>
  );
}

function FunnelVisualization({
  goals,
  timeframe,
}: {
  goals: ManagerGoal[];
  timeframe: Timeframe;
}) {
  const goalMap = new Map(goals.map((goal) => [goal.shortName, goal]));
  const firstStepActual = getActual(goalMap.get('Referrals') ?? goals[0], timeframe) || 1;

  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
      <div className="space-y-4">
        {FUNNEL_STEPS.map((step) => {
          const goal = goalMap.get(step.key);
          if (!goal) return null;

          const actual = getActual(goal, timeframe);
          const target = getTarget(goal, timeframe);
          const progress = pct(actual, target);
          const status = getStatusConfig(progress);
          const width = Math.min((actual / firstStepActual) * 100, 100);

          return (
            <div key={step.key} className="grid grid-cols-[160px_minmax(0,1fr)_72px] items-center gap-3">
              <span className="text-sm font-medium text-gray-600">{step.label}</span>
              <div className="h-8 rounded-full bg-white px-1 py-1 shadow-sm">
                <div
                  className={`flex h-full items-center rounded-full px-3 text-xs font-semibold text-white ${status.barClass}`}
                  style={{ width: `${Math.max(width, actual > 0 ? 14 : 0)}%` }}
                >
                  {progress}%
                </div>
              </div>
              <span className="text-right text-sm font-semibold text-gray-700">{fmt(actual, goal.unit)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function IndividualMetricCell({ goal, timeframe }: { goal?: ManagerGoal; timeframe: Timeframe }) {
  if (!goal) return <span className="text-sm text-gray-400">—</span>;

  const actual = getActual(goal, timeframe);
  const target = getTarget(goal, timeframe);
  const progress = pct(actual, target);
  const status = getStatusConfig(progress);

  return (
    <div className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className={`h-2.5 w-2.5 rounded-full ${status.dotClass}`} />
      <span className="text-sm font-medium text-gray-800">{fmt(actual, goal.unit)}</span>
    </div>
  );
}

export default function ManageGoalsPage() {
  const [timeframe, setTimeframe] = useState<Timeframe>('ytd');
  const [categoryFilter, setCategoryFilter] = useState<GoalCategory | 'all'>('all');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [roleFilter, setRoleFilter] = useState<GoalRole | 'all'>('all');
  const [firmOpen, setFirmOpen] = useState(true);
  const [roleOpen, setRoleOpen] = useState(true);
  const [individualOpen, setIndividualOpen] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredGoals = useMemo(
    () =>
      managerGoals.filter((goal) => {
        const matchesCategory = categoryFilter === 'all' || goal.category === categoryFilter;
        const matchesLevel = levelFilter === 'all' || goal.level === levelFilter;
        const matchesRole = goal.level === 'firm' || roleFilter === 'all' || goal.role === roleFilter;
        return matchesCategory && matchesLevel && matchesRole;
      }),
    [categoryFilter, levelFilter, roleFilter]
  );

  const summaryStats = useMemo(() => {
    const onTrack = filteredGoals.filter((goal) => pct(goal.ytdActual, goal.annualTarget) >= 95).length;
    const needsAttention = filteredGoals.filter((goal) => pct(goal.ytdActual, goal.annualTarget) < 80).length;

    return {
      total: filteredGoals.length,
      onTrack,
      needsAttention,
    };
  }, [filteredGoals]);

  const firmGoals = useMemo(
    () => filteredGoals.filter((goal) => goal.level === 'firm'),
    [filteredGoals]
  );

  const individualGoals = useMemo(
    () => filteredGoals.filter((goal) => goal.level === 'individual'),
    [filteredGoals]
  );

  const firmSalesGoals = useMemo(
    () => firmGoals.filter((goal) => goal.category === 'sales'),
    [firmGoals]
  );

  const firmActivityGoals = useMemo(
    () => firmGoals.filter((goal) => goal.category === 'activity'),
    [firmGoals]
  );

  const peopleLookup = useMemo(() => {
    const lookup = new Map<string, { title: string; role: GoalRole }>();

    advisorData.forEach((advisor) => {
      lookup.set(advisor.id, { title: advisor.title, role: 'advisor' });
    });

    staffData.forEach((staffMember) => {
      lookup.set(staffMember.id, { title: staffMember.role, role: 'staff' });
    });

    return lookup;
  }, []);

  const personRows = useMemo(() => {
    const rowMap = new Map<string, PersonRow>();

    individualGoals.forEach((goal) => {
      const key = goal.personId ?? goal.personName ?? goal.id;
      const profile = goal.personId ? peopleLookup.get(goal.personId) : undefined;
      const existing = rowMap.get(key);

      if (existing) {
        if (TABLE_METRICS.some((metric) => metric.key === goal.shortName)) {
          existing.metrics[goal.shortName as MetricKey] = goal;
        }
        return;
      }

      rowMap.set(key, {
        id: key,
        name: goal.personName ?? goal.personId ?? 'Unknown',
        role: goal.role ?? profile?.role ?? 'advisor',
        title: profile?.title ?? (goal.role === 'staff' ? 'Staff Member' : 'Advisor'),
        metrics: TABLE_METRICS.some((metric) => metric.key === goal.shortName)
          ? { [goal.shortName as MetricKey]: goal }
          : {},
      });
    });

    return Array.from(rowMap.values()).sort((a, b) => {
      if (a.role !== b.role) return a.role === 'advisor' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
  }, [individualGoals, peopleLookup]);

  const breakdownMetrics = useMemo(
    () =>
      TABLE_METRICS.map((metric) => {
        const matchingGoals = individualGoals.filter((goal) => goal.shortName === metric.key);
        const actual = matchingGoals.reduce((sum, goal) => sum + getActual(goal, timeframe), 0);
        const target = matchingGoals.reduce((sum, goal) => sum + getTarget(goal, timeframe), 0);

        return {
          ...metric,
          actual,
          target,
          progress: pct(actual, target),
          count: matchingGoals.length,
        };
      }).filter((metric) => metric.count > 0),
    [individualGoals, timeframe]
  );

  const showFirmSection = levelFilter === 'all' || levelFilter === 'firm';
  const showIndividualSection = levelFilter === 'all' || levelFilter === 'individual';
  const activityCards = firmActivityGoals.filter((goal) => goal.shortName === 'New HH' || goal.shortName === 'QS');

  return (
    <div className="min-h-full bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: BRAND_NAVY }}>
              Manage Goals
            </h1>
            <p className="mt-1 text-sm text-gray-600">Set and track performance goals across the firm</p>
          </div>

          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            style={{ background: BRAND_NAVY }}
          >
            <Plus size={16} />
            Create Goal
          </button>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="grid gap-4 xl:grid-cols-4 md:grid-cols-2">
            <FilterGroup label="Time Frame" options={TIMEFRAME_OPTIONS} selected={timeframe} onChange={setTimeframe} />
            <FilterGroup label="Goal Type" options={GOAL_TYPE_OPTIONS} selected={categoryFilter} onChange={setCategoryFilter} />
            <FilterGroup label="Level" options={LEVEL_OPTIONS} selected={levelFilter} onChange={setLevelFilter} />
            <FilterGroup label="Role" options={ROLE_OPTIONS} selected={roleFilter} onChange={setRoleFilter} />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <SummaryCard label="Total Goals" value={summaryStats.total.toLocaleString()} />
          <SummaryCard
            label="On Track"
            value={summaryStats.onTrack.toLocaleString()}
            badge="Healthy"
            badgeClass="bg-green-100 text-green-700"
          />
          <SummaryCard
            label="Needs Attention"
            value={summaryStats.needsAttention.toLocaleString()}
            badge="Watch"
            badgeClass="bg-red-100 text-red-700"
          />
        </div>

        {showFirmSection ? (
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <SectionHeader
              title="Firm-Level Goals"
              isOpen={firmOpen}
              onToggle={() => setFirmOpen((open) => !open)}
              action={<SectionActionButton label="Edit" icon={<Pencil size={14} />} onClick={() => setShowCreateModal(true)} />}
            />

            {firmOpen ? (
              <div className="space-y-6 p-5">
                {firmSalesGoals.length > 0 ? (
                  <div>
                    <SubsectionHeader title="Sales Goals" onEdit={() => setShowCreateModal(true)} />
                    <div className="grid gap-4 lg:grid-cols-2">
                      {firmSalesGoals.map((goal) => (
                        <GoalCard key={goal.id} goal={goal} timeframe={timeframe} onEdit={() => setShowCreateModal(true)} />
                      ))}
                    </div>
                  </div>
                ) : null}

                {firmActivityGoals.length > 0 ? (
                  <div>
                    <SubsectionHeader title="Activity Goals" onEdit={() => setShowCreateModal(true)} />
                    <div className="space-y-4">
                      <FunnelVisualization goals={firmActivityGoals} timeframe={timeframe} />
                      <div className="grid gap-4 lg:grid-cols-2">
                        {activityCards.map((goal) => (
                          <GoalCard key={goal.id} goal={goal} timeframe={timeframe} onEdit={() => setShowCreateModal(true)} />
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}

                {firmSalesGoals.length === 0 && firmActivityGoals.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-10 text-center text-sm text-gray-500">
                    No firm-level goals match the current filters.
                  </div>
                ) : null}
              </div>
            ) : null}
          </section>
        ) : null}

        {showIndividualSection ? (
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <SectionHeader
              title="Role-Level Goals"
              isOpen={roleOpen}
              onToggle={() => setRoleOpen((v) => !v)}
              action={<SectionActionButton label="Edit" icon={<Pencil size={14} />} onClick={() => setShowCreateModal(true)} />}
            />

            {roleOpen ? (
              <div className="p-5">
                <p className="text-xs text-gray-500 mb-4">Goals assigned to advisors by role type. These targets apply to all advisors holding the specified role.</p>
                <div className="grid gap-4 md:grid-cols-2">
                  {ROLE_DEFINITIONS.map((roleDef) => {
                    const goals = ROLE_GOALS.filter((g) => g.roleKey === roleDef.key);
                    return (
                      <div key={roleDef.key} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                        <div className="flex items-center justify-between mb-3 gap-3">
                          <h3 className="text-sm font-semibold text-gray-800">{roleDef.label}</h3>
                          <button
                            type="button"
                            onClick={() => setShowCreateModal(true)}
                            className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-600 transition-colors hover:bg-gray-100 flex-shrink-0"
                          >
                            <Plus size={12} />
                            Add Goal
                          </button>
                        </div>
                        {goals.length === 0 ? (
                          <p className="text-xs text-gray-400 py-2">No goals set for this role.</p>
                        ) : (
                          <div className="space-y-3">
                            {goals.map((goal) => {
                              const progress = pct(goal.ytdActual, goal.annualTarget);
                              const status = getStatusConfig(progress);
                              return (
                                <div key={goal.id} className="bg-white rounded-md border border-gray-200 p-3">
                                  <div className="flex items-center justify-between gap-2 mb-2">
                                    <p className="text-xs font-semibold text-gray-800">{goal.metricName}</p>
                                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${status.badgeClass}`}>
                                      {status.label}
                                    </span>
                                  </div>
                                  <div className="h-1.5 rounded-full bg-gray-100 mb-1.5">
                                    <div className={`h-1.5 rounded-full ${status.barClass}`} style={{ width: `${Math.min(progress, 100)}%` }} />
                                  </div>
                                  <div className="flex items-center justify-between text-xs text-gray-500">
                                    <span className={`font-semibold ${status.textClass}`}>{progress}% of target</span>
                                    <span>Target: {fmt(goal.annualTarget, goal.unit)} · Min: {fmt(goal.minTarget, goal.unit)}</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </section>
        ) : null}

        {showIndividualSection ? (
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <SectionHeader
              title="Individual Goals"
              isOpen={individualOpen}
              onToggle={() => setIndividualOpen((open) => !open)}
              action={<SectionActionButton label="Edit" icon={<Pencil size={14} />} onClick={() => setShowCreateModal(true)} />}
            />

            {individualOpen ? (
              <div className="space-y-6 p-5">
                <div className="overflow-x-auto rounded-lg border border-gray-200">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Name</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Role</th>
                        {TABLE_METRICS.map((metric) => (
                          <th key={metric.key} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                            {metric.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {personRows.length > 0 ? (
                        personRows.map((row) => (
                          <tr key={row.id} className="align-top">
                            <td className="px-4 py-3">
                              <div>
                                <p className="text-sm font-semibold text-gray-900">{row.name}</p>
                                <p className="text-xs text-gray-500">{row.title}</p>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-sm font-medium text-gray-700">
                              {row.role === 'advisor' ? 'Advisor' : 'Staff'}
                            </td>
                            {TABLE_METRICS.map((metric) => (
                              <td key={metric.key} className="px-4 py-3">
                                <IndividualMetricCell goal={row.metrics[metric.key]} timeframe={timeframe} />
                              </td>
                            ))}
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={8} className="px-4 py-10 text-center text-sm text-gray-500">
                            No individual goals match the current filters.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {breakdownMetrics.length > 0 ? (
                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">Progress Breakdown</h3>
                        <p className="text-xs text-gray-500">Team totals for {timeframeLabel(timeframe).toLowerCase()}</p>
                      </div>
                    </div>
                    <div className="grid gap-3 lg:grid-cols-2">
                      {breakdownMetrics.map((metric) => (
                        <GoalProgressBar
                          key={metric.key}
                          label={metric.label}
                          actual={fmt(metric.actual, metric.unit)}
                          goal={fmt(metric.target, metric.unit)}
                          pct={metric.progress}
                          showValues
                        />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </section>
        ) : null}

        <CreateGoalModal open={showCreateModal} onClose={() => setShowCreateModal(false)} />
      </div>
    </div>
  );
}
