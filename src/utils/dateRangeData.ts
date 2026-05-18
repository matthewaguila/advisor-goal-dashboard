import type { MonthlyRevenue, AdvisorRow, AdvisorRevenueBar } from '../data/mockData';
import { firmRevenueData, advisorData, northRegionRevenueBar } from '../data/mockData';

export type DateRangeKey = 'current' | 'last-quarter' | 'last-year' | 'custom';
export interface CustomRange { from: string; to: string }

export interface RangeData {
  revenueData: MonthlyRevenue[];
  advisors: AdvisorRow[];
  revenueBar: AdvisorRevenueBar[];
  subtitle: string;
}

// Flow metrics (Revenue, NewHH, FYC) scale with the number of months.
// Stock/rate metrics (AUM, MeetingsKept%) do not scale.
function scaleAdvisors(advisors: AdvisorRow[], factor: number): AdvisorRow[] {
  return advisors.map((a) => ({
    ...a,
    revenueActual: Math.round(a.revenueActual * factor),
    revenueGoal: Math.round(a.revenueGoal * factor),
    newHHActual: Math.round(a.newHHActual * factor),
    newHHGoal: Math.round(a.newHHGoal * factor),
    fycActual: Math.round(a.fycActual * factor),
    fycGoal: Math.round(a.fycGoal * factor),
  }));
}

export function getRangeData(range: DateRangeKey, custom?: CustomRange): RangeData {
  // Current YTD: Jan–Oct 2025
  if (range === 'current') {
    return {
      revenueData: firmRevenueData.filter((d) => d.actual != null),
      advisors: advisorData,
      revenueBar: northRegionRevenueBar,
      subtitle: 'YTD · Jan – Oct 2025',
    };
  }

  // Last Quarter: Q3 2025 (Jul–Sep), indices 6–8
  if (range === 'last-quarter') {
    const months = firmRevenueData.slice(6, 9);
    const factor = 3 / 10;
    return {
      revenueData: months,
      advisors: scaleAdvisors(advisorData, factor),
      revenueBar: northRegionRevenueBar.map((b) => ({
        ...b,
        actual: Math.round(b.actual * factor),
        goal: Math.round(b.goal * factor),
      })),
      subtitle: 'Last Quarter · Q3 2025 (Jul – Sep)',
    };
  }

  // Last Year: Full Year 2024 — use priorYear column as actuals
  if (range === 'last-year') {
    const revenueData2024: MonthlyRevenue[] = firmRevenueData.map((d) => ({
      month: d.month,
      actual: d.priorYear,
      goal: Math.round(d.goal * 0.95),
      priorYear: Math.round(d.priorYear * 0.92),
    }));
    // Full 12-month year at ~97% of current YTD per-month pace
    const factor = (12 / 10) * 0.97;
    return {
      revenueData: revenueData2024,
      advisors: scaleAdvisors(advisorData, factor),
      revenueBar: northRegionRevenueBar.map((b) => ({
        ...b,
        actual: Math.round(b.actual * factor),
        goal: Math.round(b.goal * 0.95),
      })),
      subtitle: 'Last Year · Full Year 2024',
    };
  }

  // Custom: filter months that fall within the from/to date range
  if (range === 'custom' && custom?.from && custom?.to) {
    const from = new Date(custom.from);
    const to = new Date(custom.to);
    const filtered = firmRevenueData.filter((_, i) => {
      const d = new Date(2025, i, 1);
      return d >= from && d <= to && firmRevenueData[i].actual != null;
    });
    const monthCount = Math.max(filtered.length, 1);
    const factor = monthCount / 10;
    const fmtDate = (s: string) =>
      new Date(s).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    return {
      revenueData: filtered.length ? filtered : firmRevenueData.slice(0, 1),
      advisors: scaleAdvisors(advisorData, factor),
      revenueBar: northRegionRevenueBar.map((b) => ({
        ...b,
        actual: Math.round(b.actual * factor),
        goal: Math.round(b.goal * factor),
      })),
      subtitle: `Custom · ${fmtDate(custom.from)} – ${fmtDate(custom.to)}`,
    };
  }

  return getRangeData('current');
}
