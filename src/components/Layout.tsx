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
  HelpCircle,
  Plus,
  MessageSquare,
  User,
  ExternalLink,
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

function getStatus(p: number) {
  if (p >= 95) return { label: 'On Track',  bg: 'var(--lt-color-green-10)',  fg: 'var(--lt-color-comm-success-fg)' };
  if (p >= 80) return { label: 'Near Miss', bg: 'var(--lt-color-orange-10)', fg: 'var(--lt-color-comm-warning-fg)' };
  return              { label: 'Behind',    bg: 'var(--lt-color-red-10)',    fg: 'var(--lt-color-comm-critical-fg)' };
}

function alertBorderColor(level: string) {
  if (level === 'critical') return 'var(--lt-color-comm-critical-fg)';
  if (level === 'warning')  return 'var(--lt-color-comm-warning-fg)';
  return 'var(--lt-color-comm-info-fg)';
}

const lastUpdated = new Date().toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: '2-digit' })
  + ' @ ' + new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showAlerts, setShowAlerts] = useState(false);
  const alertRef = useRef<HTMLDivElement>(null);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({
    'competitive-edge': true,
    'services': true,
  });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (alertRef.current && !alertRef.current.contains(e.target as Node)) {
        setShowAlerts(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleSection = (id: string) =>
    setCollapsedSections(prev => ({ ...prev, [id]: !prev[id] }));

  const toggleGroup = (id: string) =>
    setCollapsedGroups(prev => ({ ...prev, [id]: !prev[id] }));

  const isActive = (path: string) =>
    path !== '#' && (location.pathname === path || (path === '/firm' && location.pathname === '/'));

  const pct = (a: number, g: number) => Math.round((a / g) * 100);

  const kpiRows = [
    { label: 'Revenue',        pct: pct(firmKPIs.revenueActual, firmKPIs.revenueGoal) },
    { label: 'New Households', pct: pct(firmKPIs.newHHActual, firmKPIs.newHHGoal) },
    { label: 'AUM',            pct: pct(firmKPIs.aumActual * 100, firmKPIs.aumGoal * 100) },
    { label: 'Meetings Kept',  pct: pct(firmKPIs.meetingsKeptActual, firmKPIs.meetingsKeptGoal) },
    { label: 'FYC',            pct: pct(firmKPIs.fycActual, firmKPIs.fycGoal) },
  ];

  const footerLinks = ['Information', 'Linknet', 'Consumer Site', 'Applications', 'CRM', 'CSS'];
  const supportInfo = '800-342-4820 opt.5  |  Mon – Fri  7am – 6pm CT';

  return (
    /* ── Outer shell: left nav + body + utility rail ── */
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--lt-color-background-page)' }}>

      {/* ── Left sidebar — luna neutral design token style ── */}
      <aside className="w-60 flex-shrink-0 flex flex-col" style={{ background: 'var(--lt-color-neutral-5)', borderRight: '1px solid var(--lt-color-neutral-20)' }}>
        {/* Logo — matches parent nav height */}
        <div style={{
          height: '3rem',
          flexShrink: 0,
          padding: '0 1rem',
          display: 'flex',
          alignItems: 'center',
          background: 'var(--lt-color-neutral-5)',
          borderBottom: '1px solid var(--lt-color-neutral-20)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <svg width="28" height="28" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
              <circle cx="15" cy="15" r="15" fill="#162040"/>
              <path d="M15 4 L8 11 L15 11 Z" fill="#3A7FCC"/>
              <path d="M15 4 L22 11 L15 11 Z" fill="#5BA8E8"/>
              <path d="M8 11 L15 11 L11 20 Z" fill="#2C6BB8"/>
              <path d="M22 11 L15 11 L19 20 Z" fill="#6BBEF0"/>
              <path d="M15 11 L19 20 L11 20 Z" fill="#90D0FF"/>
              <path d="M8 11 L11 20 L15 26 Z" fill="#1E54A0"/>
              <path d="M22 11 L19 20 L15 26 Z" fill="#4A96D8"/>
              <path d="M11 20 L19 20 L15 26 Z" fill="#AAE0FF"/>
            </svg>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--lt-color-content-default)', letterSpacing: '0.025em' }}>NM Advisor</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-3">
          {navSections.map((section, si) => {
            const sectionCollapsed = collapsedSections[section.id];
            return (
              <div key={section.id} style={si > 0 ? { marginTop: '0.25rem', borderTop: '1px solid var(--lt-color-neutral-20)', paddingTop: '0.25rem' } : {}}>
                {/* Section header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.625rem 1rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--lt-color-content-default)', fontWeight: 600, fontSize: '0.875rem' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--lt-color-neutral-10)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'none'; }}
                >
                  <span>{section.label}</span>
                  <span style={{ width: '1.25rem', height: '1.25rem', borderRadius: '50%', border: '1px solid var(--lt-color-neutral-20)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {sectionCollapsed
                      ? <ChevronDown size={11} style={{ color: 'var(--lt-color-content-secondary)' }} />
                      : <ChevronUp size={11} style={{ color: 'var(--lt-color-content-secondary)' }} />}
                  </span>
                </button>

                {!sectionCollapsed && (
                  <div className="pb-1">
                    {/* Sub-groups */}
                    {section.groups.map((group) => {
                      const groupCollapsed = collapsedGroups[group.id];
                      return (
                        <div key={group.id}>
                          <button
                            onClick={() => toggleGroup(group.id)}
                            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.375rem 1rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--lt-color-content-secondary)', fontWeight: 600, fontSize: '0.75rem' }}
                            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--lt-color-neutral-10)'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'none'; }}
                          >
                            <span>{group.label}</span>
                            <ChevronDown
                              size={12}
                              style={{ color: 'var(--lt-color-content-secondary)', transition: 'transform 0.15s', transform: groupCollapsed ? 'none' : 'rotate(180deg)' }}
                            />
                          </button>
                          {!groupCollapsed && (
                            <div>
                              {group.items.map((item) => {
                                const active = isActive(item.path);
                                return (
                                  <button
                                    key={item.path + item.label}
                                    onClick={() => item.path !== '#' && navigate(item.path)}
                                    style={{
                                      width: '100%', textAlign: 'left', paddingLeft: '1.5rem', paddingRight: '1rem', paddingTop: '0.375rem', paddingBottom: '0.375rem',
                                      fontSize: '0.875rem', position: 'relative', border: 'none', cursor: 'pointer', transition: 'background 0.1s',
                                      background: active ? 'var(--lt-color-neutral-10)' : 'none',
                                      color: active ? 'var(--lt-color-actionable-enabled)' : 'var(--lt-color-content-default)',
                                      fontWeight: active ? 500 : 400,
                                    }}
                                    onMouseEnter={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'var(--lt-color-neutral-10)'; }}
                                    onMouseLeave={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'none'; }}
                                  >
                                    {active && (
                                      <span className="absolute left-0 top-1 bottom-1 w-0.5 rounded-r" style={{ background: 'var(--lt-color-actionable-enabled)' }} />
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
                          style={{
                            width: '100%', textAlign: 'left', padding: '0.375rem 1rem',
                            fontSize: '0.875rem', position: 'relative', border: 'none', cursor: 'pointer', transition: 'background 0.1s',
                            background: active ? 'var(--lt-color-neutral-10)' : 'none',
                            color: active ? 'var(--lt-color-actionable-enabled)' : 'var(--lt-color-content-default)',
                            fontWeight: active ? 500 : 400,
                          }}
                          onMouseEnter={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'var(--lt-color-neutral-10)'; }}
                          onMouseLeave={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'none'; }}
                        >
                          {active && (
                            <span className="absolute left-0 top-1 bottom-1 w-0.5 rounded-r" style={{ background: 'var(--lt-color-actionable-enabled)' }} />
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
        <div style={{ padding: '0.75rem', borderTop: '1px solid var(--lt-color-neutral-20)' }}>
          <button
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', fontSize: '0.875rem', color: 'var(--lt-color-content-secondary)', background: 'none', border: 'none', cursor: 'pointer', transition: 'all 0.15s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--lt-color-neutral-10)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--lt-color-content-default)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'none'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--lt-color-content-secondary)'; }}
          >
            <Settings size={16} />
            Settings
          </button>
        </div>
      </aside>

      {/* ── Main column: page header + content ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>

        {/* ── Page Header — navy global nav matching LP - Global Nav Bar style ── */}
        <header style={{
          background: 'var(--lt-color-neutral-90)',
          borderBottom: 'none',
          flexShrink: 0,
          padding: '0 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          height: '3rem',
        }}>
          {/* Title block */}
          <div>
            <h1 style={{
              margin: 0,
              fontSize: 'var(--lt-type-font-size-200)',
              fontWeight: 'var(--lt-type-font-weight-medium)',
              color: '#ffffff',
              lineHeight: 1.2,
            }}>
              My Dashboard
            </h1>
            <p style={{
              margin: '0.0625rem 0 0',
              fontSize: '0.6875rem',
              color: 'rgba(255,255,255,0.5)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              LAST UPDATED: {lastUpdated}
            </p>
          </div>

          {/* Header right actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {/* Dashboard Actions button */}
            <button className="lw-btn" style={{
              display: 'flex', alignItems: 'center', gap: '0.375rem',
              borderColor: 'rgba(255,255,255,0.3)', color: '#fff',
              background: 'rgba(255,255,255,0.08)',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
            >
              Dashboard Actions
              <ChevronDown size={14} />
            </button>

            {/* Avatar */}
            <button style={{
              display: 'flex', alignItems: 'center', gap: '0.375rem',
              background: 'none', border: 'none', cursor: 'pointer',
            }}>
              <div style={{
                width: '1.75rem', height: '1.75rem', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(255,255,255,0.2)', color: '#fff',
                fontSize: '0.6875rem', fontWeight: 600,
              }}>
                MR
              </div>
              <span style={{ fontSize: 'var(--lt-type-font-size-175)', color: 'rgba(255,255,255,0.85)' }}>Mark R.</span>
              <ChevronDown size={12} style={{ color: 'rgba(255,255,255,0.5)' }} />
            </button>
          </div>
        </header>

        {/* ── Body: page content + utility rail ── */}
        <div style={{ flex: 1, display: 'flex', minHeight: 0, overflow: 'hidden' }}>
          {/* Main page content */}
          <main style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
            {children}

            {/* ── NM Portal Footer ── */}
            <footer className="nm-footer">
              <div className="nm-footer-links">
                {footerLinks.map((link, i) => (
                  <span key={link}>
                    <a href="#">{link}</a>
                    {i < footerLinks.length - 1 && <span className="nm-footer-divider">|</span>}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0 0.125rem', marginBottom: '0.375rem' }}>
                <span style={{ marginRight: '0.375rem' }}>Support: {supportInfo}</span>
                <span className="nm-footer-divider">|</span>
                <button>Submit Feedback</button>
                <span className="nm-footer-divider">|</span>
                <button>Help Center</button>
              </div>
              <p style={{ margin: 0, color: 'var(--lt-color-neutral-60)', fontSize: '0.75rem' }}>
                © {new Date().getFullYear()} Northwestern Mutual. Member of The Northwestern Mutual Life Insurance Company and its affiliates.
              </p>
            </footer>
          </main>

          {/* ── Right Utility Rail (luna UtilityRailWrapper pattern) ── */}
          <aside style={{
            width: '2.75rem',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: '0.875rem',
            gap: '0.375rem',
            background: 'var(--lt-color-background-default)',
            borderLeft: '1px solid var(--lt-color-border-subtle)',
            position: 'relative',
          }}>
            <button className="lw-util-btn" title="Help"><HelpCircle size={16} /></button>

            {/* Bell — alerts dropdown */}
            <div style={{ position: 'relative' }} ref={alertRef}>
              <button
                className="lw-util-btn"
                title="Notifications"
                onClick={() => setShowAlerts(v => !v)}
                style={{ position: 'relative' }}
              >
                <Bell size={16} />
                <span style={{
                  position: 'absolute', top: '0.25rem', right: '0.25rem',
                  width: '0.375rem', height: '0.375rem', borderRadius: '50%',
                  background: 'var(--lt-color-comm-critical-fg)',
                }} />
              </button>

              {showAlerts && (
                <div style={{
                  position: 'absolute', right: '2.875rem', top: 0,
                  width: '20rem', background: 'var(--lt-color-background-default)',
                  border: '1px solid var(--lt-color-border-subtle)',
                  borderRadius: 'var(--lt-border-radius-large)',
                  boxShadow: '0 8px 24px rgba(92,105,127,0.18)',
                  zIndex: 50, overflow: 'hidden',
                }}>
                  {/* Panel header */}
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '0.75rem 1rem', borderBottom: '1px solid var(--lt-color-border-subtle)',
                    background: 'var(--nm-navy)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Bell size={13} style={{ color: 'rgba(255,255,255,0.8)' }} />
                      <span style={{ fontSize: 'var(--lt-type-font-size-175)', fontWeight: 'var(--lt-type-font-weight-medium)', color: '#fff' }}>
                        Alerts & Insights
                      </span>
                      <span style={{
                        fontSize: '0.6875rem', background: 'var(--lt-color-comm-critical-fg)', color: '#fff',
                        padding: '0.0625rem 0.375rem', borderRadius: 'var(--lt-border-radius-full)', fontWeight: 600,
                      }}>
                        {firmCoachingAlerts.filter(a => a.level !== 'info').length}
                      </span>
                    </div>
                    <button onClick={() => setShowAlerts(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.6)', padding: '0.125rem' }}>
                      <X size={13} />
                    </button>
                  </div>

                  <div style={{ maxHeight: '27rem', overflowY: 'auto' }}>
                    {/* KPI rows */}
                    <div style={{ padding: '0.75rem 1rem 0.5rem' }}>
                      <p style={{ fontSize: 'var(--lt-type-font-size-150)', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-content-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                        Goal Tracking
                      </p>
                      {kpiRows.map((row) => {
                        const status = getStatus(row.pct);
                        const TrendIcon = row.pct >= 95 ? TrendingUp : row.pct >= 80 ? Minus : TrendingDown;
                        return (
                          <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.375rem 0.5rem', borderRadius: 'var(--lt-border-radius-large)', marginBottom: '0.25rem', background: status.bg }}>
                            <TrendIcon size={12} style={{ color: status.fg, flexShrink: 0 }} />
                            <span style={{ fontSize: 'var(--lt-type-font-size-175)', color: 'var(--lt-color-content-default)', flex: 1, fontWeight: 'var(--lt-type-font-weight-medium)' }}>{row.label}</span>
                            <span style={{ fontSize: 'var(--lt-type-font-size-175)', fontWeight: 600, color: status.fg }}>{row.pct}%</span>
                            <span className="lw-badge" style={{ background: status.fg, color: '#fff', fontSize: '0.6875rem' }}>{status.label}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div style={{ borderTop: '1px solid var(--lt-color-border-subtle)', margin: '0 1rem' }} />

                    {/* Coaching alerts */}
                    <div style={{ padding: '0.75rem 1rem 1rem' }}>
                      <p style={{ fontSize: 'var(--lt-type-font-size-150)', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-content-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                        Coaching Opportunities
                      </p>
                      {firmCoachingAlerts.map((alert) => (
                        <div key={alert.id} style={{
                          borderLeft: `2px solid ${alertBorderColor(alert.level)}`,
                          paddingLeft: '0.625rem', paddingRight: '0.5rem', paddingTop: '0.5rem', paddingBottom: '0.5rem',
                          background: 'var(--lt-color-neutral-1)', borderRadius: '0 var(--lt-border-radius-large) var(--lt-border-radius-large) 0',
                          marginBottom: '0.5rem',
                        }}>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.375rem' }}>
                            {alert.level === 'critical'
                              ? <AlertTriangle size={12} style={{ color: 'var(--lt-color-comm-critical-fg)', flexShrink: 0, marginTop: '0.125rem' }} />
                              : alert.level === 'warning'
                              ? <AlertTriangle size={12} style={{ color: 'var(--lt-color-comm-warning-fg)', flexShrink: 0, marginTop: '0.125rem' }} />
                              : <Info size={12} style={{ color: 'var(--lt-color-comm-info-fg)', flexShrink: 0, marginTop: '0.125rem' }} />}
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <p style={{ fontSize: 'var(--lt-type-font-size-175)', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-content-default)', margin: '0 0 0.125rem', lineHeight: 1.3 }}>{alert.title}</p>
                              <p style={{ fontSize: 'var(--lt-type-font-size-150)', color: 'var(--lt-color-content-secondary)', margin: 0, lineHeight: 1.5 }}>{alert.description}</p>
                              {alert.action && (
                                <p style={{ fontSize: 'var(--lt-type-font-size-150)', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-actionable-enabled)', margin: '0.25rem 0 0' }}>→ {alert.action}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div style={{ borderTop: '1px solid var(--lt-color-border-subtle)', padding: '0.5rem 1rem', background: 'var(--lt-color-neutral-1)' }}>
                    <button
                      onClick={() => { navigate('/coaching'); setShowAlerts(false); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 'var(--lt-type-font-size-175)', fontWeight: 'var(--lt-type-font-weight-medium)', color: 'var(--lt-color-actionable-enabled)', padding: 0 }}
                    >
                      View all coaching alerts →
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button className="lw-util-btn" title="Add"><Plus size={16} /></button>
            <div style={{ height: '1px', width: '1.5rem', background: 'var(--lt-color-border-subtle)', margin: '0.125rem 0' }} />
            <button className="lw-util-btn" title="Messages"><MessageSquare size={16} /></button>
            <button className="lw-util-btn" title="Profile"><User size={16} /></button>
            <button className="lw-util-btn" title="External"><ExternalLink size={14} /></button>
          </aside>
        </div>
      </div>
    </div>
  );
}
