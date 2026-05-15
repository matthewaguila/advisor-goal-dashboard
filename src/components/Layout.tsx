import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserCircle,
  Target,
  MessageSquare,
  Settings,
  Bell,
  ChevronDown,
  Building2,
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { path: '/firm', label: 'Firm Overview', icon: Building2 },
  { path: '/team', label: 'Teams', icon: Users },
  { path: '/individual', label: 'Advisors', icon: UserCircle },
  { path: '/goals', label: 'Goals', icon: Target },
  { path: '/coaching', label: 'Coaching', icon: MessageSquare },
];

export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#F5F5F5' }}>
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 flex flex-col" style={{ background: '#003366' }}>
        {/* Logo */}
        <div className="px-4 py-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded flex items-center justify-center" style={{ background: '#8B6914' }}>
              <LayoutDashboard size={14} className="text-white" />
            </div>
            <div>
              <div className="text-white text-xs font-bold leading-none">NM Advisor</div>
              <div className="text-white/60 text-xs leading-none mt-0.5">Goal Dashboard</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path || (path === '/firm' && location.pathname === '/');
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all text-left ${
                  active
                    ? 'bg-white/15 text-white'
                    : 'text-white/70 hover:bg-white/8 hover:text-white'
                }`}
              >
                <Icon size={16} className={active ? 'text-white' : 'text-white/60'} />
                {label}
              </button>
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
          <div className="flex items-center gap-3">
            {/* Period selector */}
            <div className="flex items-center border border-gray-200 rounded-md overflow-hidden text-sm">
              {['YTD', 'Q1', 'Q2', 'Q3', 'Q4'].map((p) => (
                <button
                  key={p}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    p === 'YTD' ? 'bg-gray-800 text-white' : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Notification */}
            <button className="relative p-2 text-gray-500 hover:text-gray-700">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
            </button>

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
