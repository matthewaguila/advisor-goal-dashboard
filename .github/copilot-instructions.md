# Copilot Instructions

## Commands

```bash
npm run dev        # Start dev server (HMR)
npm run build      # Type-check + production build (tsc -b && vite build)
npm run lint       # ESLint
npm run preview    # Preview production build
```

There is no test suite.

## Architecture

This is a **financial advisor performance dashboard** for Northwestern Mutual-style firms. It is a pure frontend SPA — no backend, no API calls. All data lives in `src/data/mockData.ts`.

### Three-level hierarchy

The app models performance at three levels, each with its own route and page:

| Level | Route | Page |
|-------|-------|------|
| Firm | `/firm` | `FirmDashboard.tsx` |
| Team (region) | `/team` | `TeamDashboard.tsx` |
| Individual advisor | `/individual` | `IndividualDashboard.tsx` |
| Advisor detail | `/detail/:id` | `DetailView.tsx` |

`/goals` and `/coaching` both currently render `FirmDashboard` as placeholders. `/onboard` (`OnboardingPage`) renders outside the shared `Layout`.

### Data model

`src/data/mockData.ts` exports all interfaces and data arrays:

- `firmKPIs` / `northTeamKPIs` — flat KPI summary objects
- `teamData: TeamRow[]` — per-region rollup rows
- `advisorData: AdvisorRow[]` — individual advisor rows (keyed by slug `id`, e.g. `'sarah-mitchell'`)
- `firmRevenueData: MonthlyRevenue[]` — monthly actual/goal/priorYear (Nov–Dec have `null` actuals)
- Coaching alerts: `firmCoachingAlerts`, `teamCoachingAlerts`, `individualCoachingAlerts`
- Historical insights: `firmInsights`, `individualInsights`
- `weeklyActivityData`, `northRegionRevenueBar`

### Routing

`App.tsx` uses nested `<Routes>`. The outer route wraps everything except `/onboard` in `<Layout>`. `DetailView` receives the advisor slug via `useParams<{ id: string }>()` and falls back to `advisorData[0]` if not found.

## Key Conventions

### Status thresholds (used everywhere consistently)

```
≥ 95% to goal  →  "On Track"  (green:  bg-green-*, text-green-*)
≥ 80% to goal  →  "Near Miss" (amber:  bg-amber-*, text-amber-*)
<  80% to goal  →  "Behind"   (red:    bg-red-*,   text-red-*)
```

This logic lives in `MetricCard.tsx` (`getStatusConfig`), `GoalProgressBar.tsx` (`getBarColor`/`getTextColor`), and is reproduced inline in some pages. Keep these thresholds in sync.

### Brand colors (always inline `style={}`, not Tailwind)

| Token | Value | Usage |
|-------|-------|-------|
| NM Navy | `#003366` | Sidebar background, header text, active buttons |
| Gold | `#8B6914` | Logo icon background |
| Behind red | `#DC2626` | Coaching alert badge |

Tailwind is used for layout, spacing, and gray/green/amber/red semantic colors. The two brand colors above always use inline styles.

### Tailwind CSS v4

Tailwind is loaded via `@tailwindcss/vite` (the Vite plugin). There is no `tailwind.config.js`. CSS customization goes in `src/index.css`.

### Local utility functions (duplicated by design)

`fmt(n)` (number → `"$3.1M"` / `"$312K"`) and `pct(actual, goal)` (→ integer percentage) are defined as local functions inside each page file. Do not extract them to a shared util — the pattern is intentional for page-level isolation.

### KPI metrics tracked

Revenue, New Households (HH), AUM (in $M), Meetings Kept (%), FYC (First Year Commission).

### Recharts conventions

When adding any new chart, follow the patterns in `RevenueChart.tsx`:

- `<CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />` — near-invisible grid
- `<XAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />`
- `<YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6B7280' }} width={52} />`
- Always replace the default tooltip with a `CustomTooltip` component styled as a Tailwind card (`bg-white border border-gray-200 rounded-lg shadow-lg p-3`)
- Use visual hierarchy across lines: primary = solid + `strokeWidth={2.5}` + dots; secondary = dashed + `strokeWidth={2}` + no dots; tertiary = dashed + `strokeWidth={1.5}` + gray + no dots
- Wrap in `<ResponsiveContainer width="100%" height={240}>` inside a `bg-white rounded-lg border border-gray-200 shadow-sm p-4` card

### Icons

All icons come from `lucide-react`. Do not add a second icon library.

### Components

Reusable UI components in `src/components/`:
- `MetricCard` — KPI summary card with badge, trend arrow, and progress bar
- `GoalProgressBar` — labeled progress bar with color-coded status
- `RevenueChart` — Recharts line chart for actual/goal/prior-year
- `PerformanceTable` — sortable table of team/advisor rows
- `CoachingAlert` — alert card with `critical` / `warning` / `info` levels
- `Layout` — sidebar nav + top header shell
