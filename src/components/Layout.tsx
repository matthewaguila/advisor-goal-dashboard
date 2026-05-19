import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Settings,
  Bell,
  ChevronDown,
  ChevronUp,
  X,
  AlertTriangle,
  Info,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';
import { firmCoachingAlerts, firmKPIs } from '../data/mockData';

interface LayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  path: string;
  label: string;
}

interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
}

interface NavSection {
  id: string;
  label: string;
  groups: NavGroup[];
  directItems?: NavItem[];
}

const navSections: NavSection[] = [
  {
    id: 'business',
    label: 'Business',
    groups: [
      {
        id: 'business-planning',
        label: 'Business Planning',
        items: [
          { path: '/firm', label: 'Goal Tracking' },
          { path: '/manage-goals', label: 'Manage Goals' },
          { path: '/individual', label: 'Advisors' },
        ],
      },
      {
        id: 'competitive-edge',
        label: 'Competitive Edge',
        items: [
          { path: '/goals', label: 'Goals' },
          { path: '/coaching', label: 'Coaching' },
        ],
      },
      {
        id: 'services',
        label: 'Services',
        items: [
          { path: '#', label: 'Operations & Planning' },
          { path: '#', label: 'Suite' },
          { path: '#', label: 'QBO Integration' },
        ],
      },
    ],
  },
  {
    id: 'development',
    label: 'Development',
    groups: [],
    directItems: [
      { path: '#', label: 'Credentials' },
      { path: '#', label: 'Learning' },
      { path: '#', label: 'Licenses' },
      { path: '#', label: 'NMIS Registrations' },
    ],
  },
];

export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({
    'competitive-edge': true,
    'services': true,
  });
  const [showAlerts, setShowAlerts] = useState(false);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (alertRef.current && !alertRef.current.contains(e.target as Node)) {
        setShowAlerts(false);
      }
    }
    if (showAlerts) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showAlerts]);

  const toggleSection = (id: string) =>
    setCollapsedSections((s) => ({ ...s, [id]: !s[id] }));
  const toggleGroup = (id: string) =>
    setCollapsedGroups((g) => ({ ...g, [id]: !g[id] }));

  const isActive = (path: string) =>
    path !== '#' && (location.pathname === path || (path === '/firm' && location.pathname === '/'));

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#F5F5F5' }}>
      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 flex flex-col" style={{ background: '#003366' }}>
        {/* Logo */}
        <div className="px-4 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            {/* Gem icon */}
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
              <circle cx="15" cy="15" r="15" fill="#162040"/>
              {/* Crown top-left */}
              <path d="M15 4 L8 11 L15 11 Z" fill="#3A7FCC"/>
              {/* Crown top-right */}
              <path d="M15 4 L22 11 L15 11 Z" fill="#5BA8E8"/>
              {/* Left pavilion */}
              <path d="M8 11 L15 11 L11 20 Z" fill="#2C6BB8"/>
              {/* Right pavilion */}
              <path d="M22 11 L15 11 L19 20 Z" fill="#6BBEF0"/>
              {/* Center table */}
              <path d="M15 11 L19 20 L11 20 Z" fill="#90D0FF"/>
              {/* Culet bottom-left */}
              <path d="M8 11 L11 20 L15 26 Z" fill="#1E54A0"/>
              {/* Culet bottom-right */}
              <path d="M22 11 L19 20 L15 26 Z" fill="#4A96D8"/>
              {/* Culet bottom-center */}
              <path d="M11 20 L19 20 L15 26 Z" fill="#AAE0FF"/>
            </svg>
            <span className="text-white text-sm font-semibold tracking-wide">NM Advisor</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-3">
          {navSections.map((section, si) => {
            const sectionCollapsed = collapsedSections[section.id];
            return (
              <div key={section.id} className={si > 0 ? 'mt-1 border-t border-white/10 pt-1' : ''}>
                {/* Section header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-white font-semibold text-sm hover:bg-white/5 transition-colors"
                >
                  <span>{section.label}</span>
                  <span className="w-5 h-5 rounded-full border border-white/30 flex items-center justify-center flex-shrink-0">
                    {sectionCollapsed
                      ? <ChevronDown size={11} className="text-white/70" />
                      : <ChevronUp size={11} className="text-white/70" />}
                  </span>
                </button>

                {!sectionCollapsed && (
                  <div className="pb-1">
                    {/* Sub-groups */}
                    {section.groups.map((group) => {
                      const groupCollapsed = collapsedGroups[group.id];
                      return (
                        <div key={group.id}>
                          {/* Group header */}
                          <button
                            onClick={() => toggleGroup(group.id)}
                            className="w-full flex items-center justify-between px-4 py-1.5 text-white/90 font-semibold text-xs hover:bg-white/5 transition-colors"
                          >
                            <span>{group.label}</span>
                            <ChevronDown
                              size={12}
                              className={`text-white/50 transition-transform ${groupCollapsed ? '' : 'rotate-180'}`}
                            />
                          </button>

                          {/* Group items */}
                          {!groupCollapsed && (
                            <div>
                              {group.items.map((item) => {
                                const active = isActive(item.path);
                                return (
                                  <button
                                    key={item.path}
                                    onClick={() => item.path !== '#' && navigate(item.path)}
                                    className={`w-full text-left pl-6 pr-4 py-1.5 text-sm transition-colors relative ${
                                      active
                                        ? 'text-white bg-white/10'
                                        : 'text-white/65 hover:text-white hover:bg-white/5'
                                    }`}
                                  >
                                    {active && (
                                      <span
                                        className="absolute left-0 top-1 bottom-1 w-0.5 rounded-r"
                                        style={{ background: '#fff' }}
                                      />
                                    )}
                                    {item.label}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {/* Direct items (no group) */}
                    {section.directItems?.map((item) => {
                      const active = isActive(item.path);
                      return (
                        <button
                          key={item.path + item.label}
                          onClick={() => item.path !== '#' && navigate(item.path)}
                          className={`w-full text-left px-4 py-1.5 text-sm transition-colors relative ${
                            active
                              ? 'text-white bg-white/10'
                              : 'text-white/65 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {active && (
                            <span
                              className="absolute left-0 top-1 bottom-1 w-0.5 rounded-r"
                              style={{ background: '#fff' }}
                            />
                          )}
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-3 border-t border-white/10">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-white/60 hover:bg-white/8 hover:text-white transition-all">
            <Settings size={16} />
            Settings
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top header */}
        <header className="bg-white border-b border-gray-200 flex-shrink-0 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-base font-semibold text-gray-900" style={{ color: '#003366' }}>
                Lakeside Financial Group
              </h1>
              <p className="text-xs text-gray-400">Chicago Metro · 33 Advisors</p>
            </div>
          </div>
          <div className="flex items-center gap-3">            {/* Notification */}
            <div className="relative" ref={alertRef}>
              <button
                onClick={() => setShowAlerts((v) => !v)}
                className="relative p-2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <Bell size={16} />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
              </button>

              {showAlerts && (() => {
                const calcPct = (a: number, g: number) => Math.round((a / g) * 100);
                const kpiRows = [
                  { label: 'Revenue YTD', pct: calcPct(firmKPIs.revenueActual, firmKPIs.revenueGoal), actual: '$3.1M', goal: '$4.2M' },
                  { label: 'New Households', pct: calcPct(firmKPIs.newHHActual, firmKPIs.newHHGoal), actual: '67', goal: '80' },
                  { label: 'AUM', pct: calcPct(firmKPIs.aumActual, firmKPIs.aumGoal), actual: '$185M', goal: '$210M' },
                  { label: 'Meetings Kept', pct: calcPct(firmKPIs.meetingsKeptActual, firmKPIs.meetingsKeptGoal), actual: '71%', goal: '75%' },
                ];
                const getStatus = (p: number) =>
                  p >= 95 ? { label: 'On Track', color: '#16A34A', bg: '#F0FDF4' }
                  : p >= 80 ? { label: 'Near Miss', color: '#D97706', bg: '#FFFBEB' }
                  : { label: 'Behind', color: '#DC2626', bg: '#FEF2F2' };
                const alertIcon = (level: string) =>
                  level === 'critical' ? <AlertTriangle size={13} className="text-red-500 flex-shrink-0 mt-0.5" />
                  : level === 'warning' ? <AlertTriangle size={13} className="text-amber-500 flex-shrink-0 mt-0.5" />
                  : <Info size={13} className="text-blue-400 flex-shrink-0 mt-0.5" />;
                const alertBorder = (level: string) =>
                  level === 'critical' ? 'border-l-red-400' : level === 'warning' ? 'border-l-amber-400' : 'border-l-blue-300';

                return (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                    {/* Panel header */}
                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100" style={{ background: '#003366' }}>
                      <div className="flex items-center gap-2">
                        <Bell size={14} className="text-white/80" />
                        <span className="text-sm font-semibold text-white">Alerts & Insights</span>
                        <span className="text-xs bg-red-500 text-white px-1.5 py-0.5 rounded-full font-bold leading-none">
                          {firmCoachingAlerts.filter(a => a.level !== 'info').length}
                        </span>
                      </div>
                      <button onClick={() => setShowAlerts(false)} className="text-white/60 hover:text-white transition-colors">
                        <X size={14} />
                      </button>
                    </div>

                    <div className="max-h-[440px] overflow-y-auto">
                      {/* Goal Tracking KPI summary */}
                      <div className="px-4 pt-3 pb-2">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Goal Tracking</p>
                        <div className="space-y-1.5">
                          {kpiRows.map((row) => {
                            const status = getStatus(row.pct);
                            const TrendIcon = row.pct >= 95 ? TrendingUp : row.pct >= 80 ? Minus : TrendingDown;
                            return (
                              <div key={row.label} className="flex items-center gap-2 py-1.5 px-2 rounded-lg" style={{ background: status.bg }}>
                                <TrendIcon size={13} style={{ color: status.color }} className="flex-shrink-0" />
                                <span className="text-xs text-gray-700 flex-1 font-medium">{row.label}</span>
                                <span className="text-xs font-semibold" style={{ color: status.color }}>{row.pct}%</span>
                                <span
                                  className="text-xs font-semibold px-1.5 py-0.5 rounded-full"
                                  style={{ background: status.color, color: '#fff', fontSize: '10px' }}
                                >
                                  {status.label}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="border-t border-gray-100 mx-4" />

                      {/* Coaching opportunities */}
                      <div className="px-4 pt-3 pb-4">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Coaching Opportunities</p>
                        <div className="space-y-2">
                          {firmCoachingAlerts.map((alert) => (
                            <div
                              key={alert.id}
                              className={`border-l-2 pl-2.5 pr-2 py-2 bg-gray-50 rounded-r-lg ${alertBorder(alert.level)}`}
                            >
                              <div className="flex items-start gap-1.5">
                                {alertIcon(alert.level)}
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-semibold text-gray-800 leading-snug">{alert.title}</p>
                                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{alert.description}</p>
                                  <p className="text-xs font-medium mt-1" style={{ color: '#003366' }}>→ {alert.action}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="border-t border-gray-100 px-4 py-2.5 bg-gray-50">
                      <button
                        onClick={() => { navigate('/coaching'); setShowAlerts(false); }}
                        className="text-xs font-medium hover:underline"
                        style={{ color: '#003366' }}
                      >
                        View all coaching alerts →
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Avatar */}
            <button className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: '#003366' }}>
                MR
              </div>
              <span className="text-xs font-medium text-gray-600">Mark R.</span>
              <ChevronDown size={12} className="text-gray-400" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
