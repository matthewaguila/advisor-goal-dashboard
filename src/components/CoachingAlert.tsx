import { AlertTriangle, Info, XCircle, ChevronRight } from 'lucide-react';
import type { CoachingAlert } from '../data/mockData';

interface CoachingAlertProps {
  alert: CoachingAlert;
}

const levelConfig = {
  critical: {
    icon: XCircle,
    bg: 'bg-red-50',
    border: 'border-red-200',
    iconColor: 'text-red-600',
    titleColor: 'text-red-800',
    badgeCls: 'bg-red-100 text-red-700',
    badgeLabel: 'Critical',
  },
  warning: {
    icon: AlertTriangle,
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    iconColor: 'text-amber-600',
    titleColor: 'text-amber-800',
    badgeCls: 'bg-amber-100 text-amber-700',
    badgeLabel: 'Action Needed',
  },
  info: {
    icon: Info,
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    iconColor: 'text-blue-600',
    titleColor: 'text-blue-800',
    badgeCls: 'bg-blue-100 text-blue-700',
    badgeLabel: 'Insight',
  },
};

export default function CoachingAlertCard({ alert }: CoachingAlertProps) {
  const cfg = levelConfig[alert.level];
  const IconComp = cfg.icon;
  return (
    <div className={`${cfg.bg} border ${cfg.border} rounded-lg p-3 mb-2`}>
      <div className="flex items-start gap-2">
        <IconComp size={16} className={`${cfg.iconColor} mt-0.5 flex-shrink-0`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className={`text-xs font-bold ${cfg.titleColor}`}>{alert.title}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${cfg.badgeCls}`}>{cfg.badgeLabel}</span>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">{alert.description}</p>
          {alert.action && (
            <button className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 transition-colors">
              {alert.action} <ChevronRight size={12} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
