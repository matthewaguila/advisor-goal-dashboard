// ─── Revenue Trend Data ──────────────────────────────────────────────────────

export interface MonthlyRevenue {
  month: string;
  actual: number;
  goal: number;
  priorYear: number;
}

export const firmRevenueData: MonthlyRevenue[] = [
  { month: 'Jan', actual: 210000, goal: 350000, priorYear: 195000 },
  { month: 'Feb', actual: 245000, goal: 350000, priorYear: 228000 },
  { month: 'Mar', actual: 318000, goal: 350000, priorYear: 302000 },
  { month: 'Apr', actual: 290000, goal: 350000, priorYear: 275000 },
  { month: 'May', actual: 335000, goal: 350000, priorYear: 310000 },
  { month: 'Jun', actual: 312000, goal: 350000, priorYear: 298000 },
  { month: 'Jul', actual: 280000, goal: 350000, priorYear: 265000 },
  { month: 'Aug', actual: 305000, goal: 350000, priorYear: 288000 },
  { month: 'Sep', actual: 272000, goal: 350000, priorYear: 260000 },
  { month: 'Oct', actual: 295000, goal: 350000, priorYear: 315000 },
  { month: 'Nov', actual: null as unknown as number, goal: 350000, priorYear: 330000 },
  { month: 'Dec', actual: null as unknown as number, goal: 350000, priorYear: 348000 },
];

// ─── Team Data ───────────────────────────────────────────────────────────────

export interface TeamRow {
  id: string;
  name: string;
  advisorCount: number;
  revenueActual: number;
  revenueGoal: number;
  newHHActual: number;
  newHHGoal: number;
  aumActual: number;
  aumGoal: number;
  fycActual: number;
  fycGoal: number;
  status: 'on-track' | 'behind' | 'near-miss';
}

export const teamData: TeamRow[] = [
  {
    id: 'north',
    name: 'North Region',
    advisorCount: 12,
    revenueActual: 1200000,
    revenueGoal: 1400000,
    newHHActual: 22,
    newHHGoal: 25,
    aumActual: 48.2,
    aumGoal: 52.0,
    fycActual: 197000,
    fycGoal: 235000,
    status: 'on-track',
  },
  {
    id: 'south',
    name: 'South Region',
    advisorCount: 9,
    revenueActual: 890000,
    revenueGoal: 1085000,
    newHHActual: 15,
    newHHGoal: 25,
    aumActual: 38.5,
    aumGoal: 52.0,
    fycActual: 148000,
    fycGoal: 225000,
    status: 'behind',
  },
  {
    id: 'central',
    name: 'Central',
    advisorCount: 7,
    revenueActual: 1010000,
    revenueGoal: 1050000,
    newHHActual: 20,
    newHHGoal: 25,
    aumActual: 44.1,
    aumGoal: 50.0,
    fycActual: 163000,
    fycGoal: 200000,
    status: 'near-miss',
  },
  {
    id: 'east',
    name: 'East Metro',
    advisorCount: 5,
    revenueActual: 580000,
    revenueGoal: 700000,
    newHHActual: 17,
    newHHGoal: 25,
    aumActual: 31.2,
    aumGoal: 40.0,
    fycActual: 112000,
    fycGoal: 160000,
    status: 'near-miss',
  },
];

// ─── Individual Advisor Data ──────────────────────────────────────────────────

export interface AdvisorRow {
  id: string;
  name: string;
  title: string;
  team: string;
  revenueActual: number;
  revenueGoal: number;
  newHHActual: number;
  newHHGoal: number;
  aumActual: number;
  aumGoal: number;
  meetingsKeptActual: number;
  meetingsKeptGoal: number;
  fycActual: number;
  fycGoal: number;
  status: 'on-track' | 'behind' | 'near-miss';
  initials: string;
  avatarColor: string;
}

export const advisorData: AdvisorRow[] = [
  {
    id: 'sarah-mitchell',
    name: 'Sarah Mitchell',
    title: 'Senior Financial Advisor',
    team: 'North Region',
    revenueActual: 312000,
    revenueGoal: 350000,
    newHHActual: 14,
    newHHGoal: 16,
    aumActual: 18.2,
    aumGoal: 20.0,
    meetingsKeptActual: 74,
    meetingsKeptGoal: 75,
    fycActual: 42000,
    fycGoal: 50000,
    status: 'near-miss',
    initials: 'SM',
    avatarColor: '#4F46E5',
  },
  {
    id: 'james-oconnell',
    name: 'James O\'Connell',
    title: 'Financial Advisor',
    team: 'North Region',
    revenueActual: 278000,
    revenueGoal: 300000,
    newHHActual: 17,
    newHHGoal: 16,
    aumActual: 22.5,
    aumGoal: 20.0,
    meetingsKeptActual: 79,
    meetingsKeptGoal: 75,
    fycActual: 58000,
    fycGoal: 50000,
    status: 'on-track',
    initials: 'JO',
    avatarColor: '#059669',
  },
  {
    id: 'priya-sharma',
    name: 'Priya Sharma',
    title: 'Financial Advisor',
    team: 'North Region',
    revenueActual: 195000,
    revenueGoal: 280000,
    newHHActual: 9,
    newHHGoal: 16,
    aumActual: 12.8,
    aumGoal: 20.0,
    meetingsKeptActual: 61,
    meetingsKeptGoal: 75,
    fycActual: 28000,
    fycGoal: 50000,
    status: 'behind',
    initials: 'PS',
    avatarColor: '#DC2626',
  },
  {
    id: 'michael-torres',
    name: 'Michael Torres',
    title: 'Associate Advisor',
    team: 'North Region',
    revenueActual: 243000,
    revenueGoal: 260000,
    newHHActual: 13,
    newHHGoal: 16,
    aumActual: 16.4,
    aumGoal: 20.0,
    meetingsKeptActual: 72,
    meetingsKeptGoal: 75,
    fycActual: 38000,
    fycGoal: 50000,
    status: 'near-miss',
    initials: 'MT',
    avatarColor: '#D97706',
  },
  {
    id: 'lisa-chen',
    name: 'Lisa Chen',
    title: 'Senior Financial Advisor',
    team: 'North Region',
    revenueActual: 172000,
    revenueGoal: 210000,
    newHHActual: 11,
    newHHGoal: 16,
    aumActual: 14.2,
    aumGoal: 20.0,
    meetingsKeptActual: 68,
    meetingsKeptGoal: 75,
    fycActual: 31000,
    fycGoal: 50000,
    status: 'behind',
    initials: 'LC',
    avatarColor: '#7C3AED',
  },
];

// ─── Weekly Activity Data (Individual) ───────────────────────────────────────

export interface WeeklyActivity {
  week: string;
  dials: number;
  appointments: number;
  newHouseholds: number;
  goalDials: number;
}

export const weeklyActivityData: WeeklyActivity[] = [
  { week: 'Wk 1', dials: 42, appointments: 8, newHouseholds: 2, goalDials: 50 },
  { week: 'Wk 2', dials: 38, appointments: 7, newHouseholds: 1, goalDials: 50 },
  { week: 'Wk 3', dials: 51, appointments: 11, newHouseholds: 3, goalDials: 50 },
  { week: 'Wk 4', dials: 45, appointments: 9, newHouseholds: 2, goalDials: 50 },
  { week: 'Wk 5', dials: 39, appointments: 6, newHouseholds: 1, goalDials: 50 },
  { week: 'Wk 6', dials: 47, appointments: 10, newHouseholds: 2, goalDials: 50 },
  { week: 'Wk 7', dials: 53, appointments: 12, newHouseholds: 3, goalDials: 50 },
  { week: 'Wk 8', dials: 44, appointments: 9, newHouseholds: 2, goalDials: 50 },
];

// ─── Team Revenue Bar Data ────────────────────────────────────────────────────

export interface AdvisorRevenueBar {
  name: string;
  actual: number;
  goal: number;
}

export const northRegionRevenueBar: AdvisorRevenueBar[] = [
  { name: 'S. Mitchell', actual: 312000, goal: 350000 },
  { name: 'J. O\'Connell', actual: 278000, goal: 300000 },
  { name: 'P. Sharma', actual: 195000, goal: 280000 },
  { name: 'M. Torres', actual: 243000, goal: 260000 },
  { name: 'L. Chen', actual: 172000, goal: 210000 },
];

// ─── Coaching Opportunities ───────────────────────────────────────────────────

export interface CoachingAlert {
  id: string;
  level: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  entity: string;
  metric?: string;
  action?: string;
}

export const firmCoachingAlerts: CoachingAlert[] = [
  {
    id: 'c1',
    level: 'critical',
    title: 'Revenue Gap — South Region',
    description: 'South Region is 18% behind annual revenue goal with 2 months remaining in Q4.',
    entity: 'South Region',
    metric: 'Revenue',
    action: 'Schedule team review',
  },
  {
    id: 'c2',
    level: 'warning',
    title: 'New Households Below Target',
    description: 'Priya Sharma, Lisa Chen, and David Park have added fewer than 10 new households YTD vs 16 goal.',
    entity: 'Multiple Advisors',
    metric: 'New Households',
    action: 'Review prospecting strategies',
  },
  {
    id: 'c3',
    level: 'warning',
    title: 'Declining Meeting Keep Rate',
    description: 'Meetings kept rate has declined for 3 consecutive weeks firm-wide — now at 71% vs 75% goal.',
    entity: 'Firm Wide',
    metric: 'Meetings Kept',
    action: 'Review scheduling process',
  },
  {
    id: 'c4',
    level: 'info',
    title: 'AUM Growth Slowing — South Region',
    description: 'South Region AUM at $38.5M vs $52M goal. Three advisors under $15M each need attention.',
    entity: 'South Region',
    metric: 'AUM',
    action: 'Assign asset-gathering coaching',
  },
];

export const teamCoachingAlerts: CoachingAlert[] = [
  {
    id: 't1',
    level: 'warning',
    title: 'Priya Sharma — New Household Gap',
    description: '9 new households YTD vs 16 goal. At current pace she will close the year at 11, 5 below target.',
    entity: 'Priya Sharma',
    metric: 'New Households',
    action: 'Schedule 1:1 prospecting review',
  },
  {
    id: 't2',
    level: 'info',
    title: 'Lisa Chen — AUM Growth Opportunity',
    description: 'Lisa has strong meeting rate but AUM growth is below pace. 3 existing clients eligible for asset consolidation.',
    entity: 'Lisa Chen',
    metric: 'AUM',
    action: 'Review client consolidation approach',
  },
  {
    id: 't3',
    level: 'info',
    title: 'Team FYC Near Goal',
    description: 'Team FYC at $197K vs $235K goal. Closing 2 pending cases this month bridges 60% of the gap.',
    entity: 'North Region',
    metric: 'FYC',
    action: 'Review pending pipeline cases',
  },
];

export const individualCoachingAlerts: CoachingAlert[] = [
  {
    id: 'i1',
    level: 'warning',
    title: 'New Household Pace Behind',
    description: '14 new households YTD vs 16 goal. Adding 2 more households this quarter closes the gap.',
    entity: 'Sarah Mitchell',
    metric: 'New Households',
    action: 'Identify 4 warm referral prospects',
  },
  {
    id: 'i2',
    level: 'info',
    title: 'AUM Growth Opportunity',
    description: '3 existing clients have held investable assets at other firms. Consolidation discussions could add $1.8M in AUM.',
    entity: 'Sarah Mitchell',
    metric: 'AUM',
    action: 'Schedule asset consolidation reviews',
  },
  {
    id: 'i3',
    level: 'info',
    title: 'FYC Gap — 2 Cases Needed',
    description: 'At current pace FYC will close at $46K vs $50K goal. Two mid-size cases in pipeline are close to decision.',
    entity: 'Sarah Mitchell',
    metric: 'FYC',
    action: 'Follow up on pending pipeline cases',
  },
];

// ─── Historical Insights ──────────────────────────────────────────────────────

export interface HistoricalInsight {
  id: string;
  icon: string;
  title: string;
  description: string;
  trend: 'positive' | 'negative' | 'neutral';
}

export const firmInsights: HistoricalInsight[] = [
  {
    id: 'h1',
    icon: '🏆',
    title: 'Best Q1 New Households in 3 Years',
    description: 'Firm added 24 new households in Q1 2025, surpassing the previous Q1 record of 21 set in 2023.',
    trend: 'positive',
  },
  {
    id: 'h2',
    icon: '📈',
    title: 'Revenue Pace Matches 2023',
    description: 'YTD revenue trajectory closely mirrors 2023\'s strong finish. Projected year-end: $3.8M.',
    trend: 'positive',
  },
  {
    id: 'h3',
    icon: '⚠️',
    title: 'Q3 Historically Soft',
    description: 'Q3 has averaged 8% below goal the past 4 years. Proactive outreach in August is recommended.',
    trend: 'negative',
  },
  {
    id: 'h4',
    icon: '📊',
    title: 'AUM Growth Accelerating',
    description: 'Firm AUM has grown $18M YTD, on pace for the largest single-year AUM increase since 2021.',
    trend: 'positive',
  },
];

export const individualInsights: HistoricalInsight[] = [
  {
    id: 'p1',
    icon: '🏆',
    title: 'Best Month: October 2024',
    description: 'Sarah\'s top revenue month was October 2024 at $48,200 — 38% above her monthly average.',
    trend: 'positive',
  },
  {
    id: 'p2',
    icon: '📈',
    title: 'New Households Up 14% vs Last Quarter',
    description: 'Added 14 new households YTD vs 12 in the same period last year, driven by referral outreach.',
    trend: 'positive',
  },
  {
    id: 'p3',
    icon: '📋',
    title: 'Meeting Keep Rate Consistent',
    description: 'Meetings kept rate has held between 72–76% for 6 consecutive months — above firm average.',
    trend: 'neutral',
  },
];

// ─── Firm KPI Summary ─────────────────────────────────────────────────────────

export const firmKPIs = {
  revenueActual: 3100000,
  revenueGoal: 4200000,
  newHHActual: 67,
  newHHGoal: 80,
  aumActual: 185,
  aumGoal: 210,
  meetingsKeptActual: 71,
  meetingsKeptGoal: 75,
  fycActual: 620000,
  fycGoal: 820000,
};

// ─── Team KPI Summary ─────────────────────────────────────────────────────────

export const northTeamKPIs = {
  revenueActual: 1200000,
  revenueGoal: 1400000,
  newHHActual: 22,
  newHHGoal: 25,
  aumActual: 48.2,
  aumGoal: 52.0,
  meetingsKeptActual: 73,
  meetingsKeptGoal: 75,
  fycActual: 197000,
  fycGoal: 235000,
};
