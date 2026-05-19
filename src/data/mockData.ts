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
    name: 'Mequon',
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
    name: 'Oak Creek',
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
    name: 'Wauwatosa',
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
    name: 'Brookfield',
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
    team: 'Mequon',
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
    team: 'Mequon',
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
    team: 'Mequon',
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
    team: 'Mequon',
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
    team: 'Mequon',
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
    title: 'Revenue Gap — Oak Creek',
    description: 'Oak Creek is 18% behind annual revenue goal with 2 months remaining in Q4.',
    entity: 'Oak Creek',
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
    title: 'AUM Growth Slowing — Oak Creek',
    description: 'Oak Creek AUM at $38.5M vs $52M goal. Three advisors under $15M each need attention.',
    entity: 'Oak Creek',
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
    entity: 'Mequon',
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

// ─── Manager Goals ─────────────────────────────────────────────────────────────

export interface StaffRow {
  id: string;
  name: string;
  role: string;
  region: string;
}

export type GoalCategory = 'sales' | 'activity' | 'custom';
export type GoalLevel = 'firm' | 'individual';
export type GoalRole = 'advisor' | 'staff';
export type GoalUnit = 'dollar' | 'number' | 'percent';

export interface ManagerGoal {
  id: string;
  category: GoalCategory;
  level: GoalLevel;
  role?: GoalRole;
  personId?: string;
  personName?: string;
  metricName: string;
  shortName: string;
  unit: GoalUnit;
  annualTarget: number;
  minTarget: number;
  quarterlyTarget: number;
  monthlyTarget: number;
  weeklyTarget: number;
  ytdActual: number;
}

export const staffData: StaffRow[] = [
  { id: 'staff-1', name: 'Linda Park', role: 'Operations Manager', region: 'North' },
  { id: 'staff-2', name: 'James Okonkwo', role: 'Client Services Associate', region: 'North' },
  { id: 'staff-3', name: 'Priya Nair', role: 'Scheduling Coordinator', region: 'South' },
  { id: 'staff-4', name: 'Tom Reyes', role: 'Financial Planning Associate', region: 'South' },
];

export const managerGoals: ManagerGoal[] = [
  // ── Firm-level Sales ──
  { id: 'fg-1',  category: 'sales',    level: 'firm', metricName: 'Total Revenue',         shortName: 'Revenue',      unit: 'dollar',  annualTarget: 4200000, minTarget: 3780000, quarterlyTarget: 1050000, monthlyTarget: 350000, weeklyTarget: 80769,  ytdActual: 3100000 },
  { id: 'fg-2',  category: 'sales',    level: 'firm', metricName: 'Total AUM',              shortName: 'AUM',          unit: 'dollar',  annualTarget: 210000000, minTarget: 189000000, quarterlyTarget: 52500000, monthlyTarget: 17500000, weeklyTarget: 4038462, ytdActual: 185000000 },
  { id: 'fg-3',  category: 'sales',    level: 'firm', metricName: 'FYC',                    shortName: 'FYC',          unit: 'dollar',  annualTarget: 820000,  minTarget: 738000,  quarterlyTarget: 205000,  monthlyTarget: 68333,  weeklyTarget: 15769,  ytdActual: 620000 },
  { id: 'fg-4',  category: 'sales',    level: 'firm', metricName: 'GDC',                    shortName: 'GDC',          unit: 'dollar',  annualTarget: 950000,  minTarget: 855000,  quarterlyTarget: 237500,  monthlyTarget: 79167,  weeklyTarget: 18269,  ytdActual: 810000 },
  { id: 'fg-5',  category: 'sales',    level: 'firm', metricName: 'New Premium',            shortName: 'Premium',      unit: 'dollar',  annualTarget: 1200000, minTarget: 1080000, quarterlyTarget: 300000,  monthlyTarget: 100000, weeklyTarget: 23077,  ytdActual: 870000 },
  { id: 'fg-6',  category: 'sales',    level: 'firm', metricName: 'New AUM',                shortName: 'New AUM',      unit: 'dollar',  annualTarget: 18000000, minTarget: 16200000, quarterlyTarget: 4500000, monthlyTarget: 1500000, weeklyTarget: 346154, ytdActual: 14200000 },
  { id: 'fg-7',  category: 'sales',    level: 'firm', metricName: 'New NM Clients',         shortName: 'New Clients',  unit: 'number',  annualTarget: 120,     minTarget: 108,     quarterlyTarget: 30,      monthlyTarget: 10,     weeklyTarget: 2,      ytdActual: 89 },
  { id: 'fg-8',  category: 'sales',    level: 'firm', metricName: 'P&L',                    shortName: 'P&L',          unit: 'dollar',  annualTarget: 800000,  minTarget: 720000,  quarterlyTarget: 200000,  monthlyTarget: 66667,  weeklyTarget: 15385,  ytdActual: 710000 },
  // ── Firm-level Activity ──
  { id: 'fa-1',  category: 'activity', level: 'firm', metricName: 'New Households',         shortName: 'New HH',       unit: 'number',  annualTarget: 80,      minTarget: 64,      quarterlyTarget: 20,      monthlyTarget: 7,      weeklyTarget: 2,      ytdActual: 67 },
  { id: 'fa-2',  category: 'activity', level: 'firm', metricName: 'Qualified Suspects',     shortName: 'QS',           unit: 'number',  annualTarget: 400,     minTarget: 320,     quarterlyTarget: 100,     monthlyTarget: 33,     weeklyTarget: 8,      ytdActual: 318 },
  { id: 'fa-3',  category: 'activity', level: 'firm', metricName: 'Referrals',              shortName: 'Referrals',    unit: 'number',  annualTarget: 300,     minTarget: 240,     quarterlyTarget: 75,      monthlyTarget: 25,     weeklyTarget: 6,      ytdActual: 241 },
  { id: 'fa-4',  category: 'activity', level: 'firm', metricName: 'First-Field Meetings',   shortName: 'FF Meetings',  unit: 'number',  annualTarget: 200,     minTarget: 160,     quarterlyTarget: 50,      monthlyTarget: 17,     weeklyTarget: 4,      ytdActual: 174 },
  { id: 'fa-5',  category: 'activity', level: 'firm', metricName: 'Meetings Held',          shortName: 'Meetings',     unit: 'number',  annualTarget: 600,     minTarget: 480,     quarterlyTarget: 150,     monthlyTarget: 50,     weeklyTarget: 12,     ytdActual: 512 },
  { id: 'fa-6',  category: 'activity', level: 'firm', metricName: 'Opens',                  shortName: 'Opens',        unit: 'number',  annualTarget: 160,     minTarget: 128,     quarterlyTarget: 40,      monthlyTarget: 13,     weeklyTarget: 3,      ytdActual: 128 },
  { id: 'fa-7',  category: 'activity', level: 'firm', metricName: 'Closes',                 shortName: 'Closes',       unit: 'number',  annualTarget: 120,     minTarget: 96,      quarterlyTarget: 30,      monthlyTarget: 10,     weeklyTarget: 2,      ytdActual: 89 },
  // ── Individual advisor Sales (5 advisors × 3 metrics) ──
  { id: 'ia-s1', category: 'sales',    level: 'individual', role: 'advisor', personId: 'sarah-mitchell', personName: 'Sarah Mitchell', metricName: 'New NM Clients', shortName: 'New Clients', unit: 'number', annualTarget: 24, minTarget: 20, quarterlyTarget: 6, monthlyTarget: 2, weeklyTarget: 1, ytdActual: 19 },
  { id: 'ia-s2', category: 'sales',    level: 'individual', role: 'advisor', personId: 'sarah-mitchell', personName: 'Sarah Mitchell', metricName: 'New Premium',    shortName: 'Premium',     unit: 'dollar', annualTarget: 240000, minTarget: 200000, quarterlyTarget: 60000, monthlyTarget: 20000, weeklyTarget: 4615, ytdActual: 187000 },
  { id: 'ia-s3', category: 'sales',    level: 'individual', role: 'advisor', personId: 'sarah-mitchell', personName: 'Sarah Mitchell', metricName: 'New AUM',        shortName: 'New AUM',     unit: 'dollar', annualTarget: 3600000, minTarget: 3000000, quarterlyTarget: 900000, monthlyTarget: 300000, weeklyTarget: 69231, ytdActual: 2900000 },
  { id: 'ib-s1', category: 'sales',    level: 'individual', role: 'advisor', personId: 'james-wilson',   personName: 'James Wilson',   metricName: 'New NM Clients', shortName: 'New Clients', unit: 'number', annualTarget: 20, minTarget: 16, quarterlyTarget: 5, monthlyTarget: 2, weeklyTarget: 1, ytdActual: 14 },
  { id: 'ib-s2', category: 'sales',    level: 'individual', role: 'advisor', personId: 'james-wilson',   personName: 'James Wilson',   metricName: 'New Premium',    shortName: 'Premium',     unit: 'dollar', annualTarget: 200000, minTarget: 160000, quarterlyTarget: 50000, monthlyTarget: 16667, weeklyTarget: 3846, ytdActual: 142000 },
  { id: 'ib-s3', category: 'sales',    level: 'individual', role: 'advisor', personId: 'james-wilson',   personName: 'James Wilson',   metricName: 'New AUM',        shortName: 'New AUM',     unit: 'dollar', annualTarget: 3000000, minTarget: 2400000, quarterlyTarget: 750000, monthlyTarget: 250000, weeklyTarget: 57692, ytdActual: 2100000 },
  { id: 'ic-s1', category: 'sales',    level: 'individual', role: 'advisor', personId: 'emily-chen',     personName: 'Emily Chen',     metricName: 'New NM Clients', shortName: 'New Clients', unit: 'number', annualTarget: 18, minTarget: 14, quarterlyTarget: 5, monthlyTarget: 2, weeklyTarget: 1, ytdActual: 17 },
  { id: 'ic-s2', category: 'sales',    level: 'individual', role: 'advisor', personId: 'emily-chen',     personName: 'Emily Chen',     metricName: 'New Premium',    shortName: 'Premium',     unit: 'dollar', annualTarget: 180000, minTarget: 144000, quarterlyTarget: 45000, monthlyTarget: 15000, weeklyTarget: 3462, ytdActual: 174000 },
  { id: 'ic-s3', category: 'sales',    level: 'individual', role: 'advisor', personId: 'emily-chen',     personName: 'Emily Chen',     metricName: 'New AUM',        shortName: 'New AUM',     unit: 'dollar', annualTarget: 2700000, minTarget: 2160000, quarterlyTarget: 675000, monthlyTarget: 225000, weeklyTarget: 51923, ytdActual: 2650000 },
  { id: 'id-s1', category: 'sales',    level: 'individual', role: 'advisor', personId: 'michael-torres', personName: 'Michael Torres', metricName: 'New NM Clients', shortName: 'New Clients', unit: 'number', annualTarget: 22, minTarget: 18, quarterlyTarget: 6, monthlyTarget: 2, weeklyTarget: 1, ytdActual: 13 },
  { id: 'id-s2', category: 'sales',    level: 'individual', role: 'advisor', personId: 'michael-torres', personName: 'Michael Torres', metricName: 'New Premium',    shortName: 'Premium',     unit: 'dollar', annualTarget: 220000, minTarget: 176000, quarterlyTarget: 55000, monthlyTarget: 18333, weeklyTarget: 4231, ytdActual: 131000 },
  { id: 'id-s3', category: 'sales',    level: 'individual', role: 'advisor', personId: 'michael-torres', personName: 'Michael Torres', metricName: 'New AUM',        shortName: 'New AUM',     unit: 'dollar', annualTarget: 3300000, minTarget: 2640000, quarterlyTarget: 825000, monthlyTarget: 275000, weeklyTarget: 63462, ytdActual: 2000000 },
  { id: 'ie-s1', category: 'sales',    level: 'individual', role: 'advisor', personId: 'ashley-nguyen',  personName: 'Ashley Nguyen',  metricName: 'New NM Clients', shortName: 'New Clients', unit: 'number', annualTarget: 16, minTarget: 13, quarterlyTarget: 4, monthlyTarget: 1, weeklyTarget: 1, ytdActual: 15 },
  { id: 'ie-s2', category: 'sales',    level: 'individual', role: 'advisor', personId: 'ashley-nguyen',  personName: 'Ashley Nguyen',  metricName: 'New Premium',    shortName: 'Premium',     unit: 'dollar', annualTarget: 160000, minTarget: 128000, quarterlyTarget: 40000, monthlyTarget: 13333, weeklyTarget: 3077, ytdActual: 156000 },
  { id: 'ie-s3', category: 'sales',    level: 'individual', role: 'advisor', personId: 'ashley-nguyen',  personName: 'Ashley Nguyen',  metricName: 'New AUM',        shortName: 'New AUM',     unit: 'dollar', annualTarget: 2400000, minTarget: 1920000, quarterlyTarget: 600000, monthlyTarget: 200000, weeklyTarget: 46154, ytdActual: 2350000 },
  // ── Individual staff Sales ──
  { id: 'st-s1', category: 'sales',    level: 'individual', role: 'staff', personId: 'staff-1', personName: 'Linda Park',     metricName: 'New NM Clients', shortName: 'New Clients', unit: 'number', annualTarget: 8,  minTarget: 6, quarterlyTarget: 2, monthlyTarget: 1, weeklyTarget: 1, ytdActual: 6 },
  { id: 'st-s2', category: 'sales',    level: 'individual', role: 'staff', personId: 'staff-4', personName: 'Tom Reyes',      metricName: 'New NM Clients', shortName: 'New Clients', unit: 'number', annualTarget: 10, minTarget: 8, quarterlyTarget: 3, monthlyTarget: 1, weeklyTarget: 1, ytdActual: 8 },
  // ── Individual advisor Activity (5 advisors × 3 metrics) ──
  { id: 'ia-a1', category: 'activity', level: 'individual', role: 'advisor', personId: 'sarah-mitchell', personName: 'Sarah Mitchell', metricName: 'New Households', shortName: 'New HH',    unit: 'number', annualTarget: 16, minTarget: 13, quarterlyTarget: 4, monthlyTarget: 1, weeklyTarget: 1, ytdActual: 13 },
  { id: 'ia-a2', category: 'activity', level: 'individual', role: 'advisor', personId: 'sarah-mitchell', personName: 'Sarah Mitchell', metricName: 'Meetings Held',  shortName: 'Meetings',  unit: 'number', annualTarget: 120, minTarget: 96, quarterlyTarget: 30, monthlyTarget: 10, weeklyTarget: 2, ytdActual: 103 },
  { id: 'ia-a3', category: 'activity', level: 'individual', role: 'advisor', personId: 'sarah-mitchell', personName: 'Sarah Mitchell', metricName: 'Referrals',      shortName: 'Referrals', unit: 'number', annualTarget: 60, minTarget: 48, quarterlyTarget: 15, monthlyTarget: 5, weeklyTarget: 1, ytdActual: 52 },
  { id: 'ib-a1', category: 'activity', level: 'individual', role: 'advisor', personId: 'james-wilson',   personName: 'James Wilson',   metricName: 'New Households', shortName: 'New HH',    unit: 'number', annualTarget: 14, minTarget: 11, quarterlyTarget: 4, monthlyTarget: 1, weeklyTarget: 1, ytdActual: 9 },
  { id: 'ib-a2', category: 'activity', level: 'individual', role: 'advisor', personId: 'james-wilson',   personName: 'James Wilson',   metricName: 'Meetings Held',  shortName: 'Meetings',  unit: 'number', annualTarget: 100, minTarget: 80, quarterlyTarget: 25, monthlyTarget: 8, weeklyTarget: 2, ytdActual: 76 },
  { id: 'ib-a3', category: 'activity', level: 'individual', role: 'advisor', personId: 'james-wilson',   personName: 'James Wilson',   metricName: 'Referrals',      shortName: 'Referrals', unit: 'number', annualTarget: 50, minTarget: 40, quarterlyTarget: 13, monthlyTarget: 4, weeklyTarget: 1, ytdActual: 37 },
  { id: 'ic-a1', category: 'activity', level: 'individual', role: 'advisor', personId: 'emily-chen',     personName: 'Emily Chen',     metricName: 'New Households', shortName: 'New HH',    unit: 'number', annualTarget: 12, minTarget: 10, quarterlyTarget: 3, monthlyTarget: 1, weeklyTarget: 1, ytdActual: 12 },
  { id: 'ic-a2', category: 'activity', level: 'individual', role: 'advisor', personId: 'emily-chen',     personName: 'Emily Chen',     metricName: 'Meetings Held',  shortName: 'Meetings',  unit: 'number', annualTarget: 90,  minTarget: 72, quarterlyTarget: 23, monthlyTarget: 8, weeklyTarget: 2, ytdActual: 88 },
  { id: 'ic-a3', category: 'activity', level: 'individual', role: 'advisor', personId: 'emily-chen',     personName: 'Emily Chen',     metricName: 'Referrals',      shortName: 'Referrals', unit: 'number', annualTarget: 45, minTarget: 36, quarterlyTarget: 11, monthlyTarget: 4, weeklyTarget: 1, ytdActual: 44 },
  { id: 'id-a1', category: 'activity', level: 'individual', role: 'advisor', personId: 'michael-torres', personName: 'Michael Torres', metricName: 'New Households', shortName: 'New HH',    unit: 'number', annualTarget: 15, minTarget: 12, quarterlyTarget: 4, monthlyTarget: 1, weeklyTarget: 1, ytdActual: 9 },
  { id: 'id-a2', category: 'activity', level: 'individual', role: 'advisor', personId: 'michael-torres', personName: 'Michael Torres', metricName: 'Meetings Held',  shortName: 'Meetings',  unit: 'number', annualTarget: 110, minTarget: 88, quarterlyTarget: 28, monthlyTarget: 9, weeklyTarget: 2, ytdActual: 74 },
  { id: 'id-a3', category: 'activity', level: 'individual', role: 'advisor', personId: 'michael-torres', personName: 'Michael Torres', metricName: 'Referrals',      shortName: 'Referrals', unit: 'number', annualTarget: 55, minTarget: 44, quarterlyTarget: 14, monthlyTarget: 5, weeklyTarget: 1, ytdActual: 32 },
  { id: 'ie-a1', category: 'activity', level: 'individual', role: 'advisor', personId: 'ashley-nguyen',  personName: 'Ashley Nguyen',  metricName: 'New Households', shortName: 'New HH',    unit: 'number', annualTarget: 10, minTarget: 8,  quarterlyTarget: 3, monthlyTarget: 1, weeklyTarget: 1, ytdActual: 10 },
  { id: 'ie-a2', category: 'activity', level: 'individual', role: 'advisor', personId: 'ashley-nguyen',  personName: 'Ashley Nguyen',  metricName: 'Meetings Held',  shortName: 'Meetings',  unit: 'number', annualTarget: 80,  minTarget: 64, quarterlyTarget: 20, monthlyTarget: 7, weeklyTarget: 2, ytdActual: 79 },
  { id: 'ie-a3', category: 'activity', level: 'individual', role: 'advisor', personId: 'ashley-nguyen',  personName: 'Ashley Nguyen',  metricName: 'Referrals',      shortName: 'Referrals', unit: 'number', annualTarget: 40, minTarget: 32, quarterlyTarget: 10, monthlyTarget: 3, weeklyTarget: 1, ytdActual: 39 },
  // ── Individual staff Activity ──
  { id: 'st-a1', category: 'activity', level: 'individual', role: 'staff', personId: 'staff-1', personName: 'Linda Park',    metricName: 'HH Scheduled',       shortName: 'HH Sched',    unit: 'number', annualTarget: 40,  minTarget: 32, quarterlyTarget: 10, monthlyTarget: 3, weeklyTarget: 1, ytdActual: 33 },
  { id: 'st-a2', category: 'activity', level: 'individual', role: 'staff', personId: 'staff-1', personName: 'Linda Park',    metricName: 'Meetings Scheduled', shortName: 'Mtgs Sched',  unit: 'number', annualTarget: 200, minTarget: 160, quarterlyTarget: 50, monthlyTarget: 17, weeklyTarget: 4, ytdActual: 168 },
  { id: 'st-a3', category: 'activity', level: 'individual', role: 'staff', personId: 'staff-2', personName: 'James Okonkwo', metricName: 'Client Follow-ups',  shortName: 'Follow-ups',  unit: 'number', annualTarget: 300, minTarget: 240, quarterlyTarget: 75, monthlyTarget: 25, weeklyTarget: 6, ytdActual: 261 },
  { id: 'st-a4', category: 'activity', level: 'individual', role: 'staff', personId: 'staff-2', personName: 'James Okonkwo', metricName: 'Outreach Calls',     shortName: 'Outreach',    unit: 'number', annualTarget: 500, minTarget: 400, quarterlyTarget: 125, monthlyTarget: 42, weeklyTarget: 10, ytdActual: 420 },
  { id: 'st-a5', category: 'activity', level: 'individual', role: 'staff', personId: 'staff-3', personName: 'Priya Nair',    metricName: 'Meetings Scheduled', shortName: 'Mtgs Sched',  unit: 'number', annualTarget: 180, minTarget: 144, quarterlyTarget: 45, monthlyTarget: 15, weeklyTarget: 3, ytdActual: 157 },
  { id: 'st-a6', category: 'activity', level: 'individual', role: 'staff', personId: 'staff-4', personName: 'Tom Reyes',     metricName: 'Plans Completed',    shortName: 'Plans',       unit: 'number', annualTarget: 60,  minTarget: 48, quarterlyTarget: 15, monthlyTarget: 5, weeklyTarget: 1, ytdActual: 49 },
  { id: 'st-a7', category: 'activity', level: 'individual', role: 'staff', personId: 'staff-4', personName: 'Tom Reyes',     metricName: 'Outreach Calls',     shortName: 'Outreach',    unit: 'number', annualTarget: 240, minTarget: 192, quarterlyTarget: 60, monthlyTarget: 20, weeklyTarget: 5, ytdActual: 198 },
];
