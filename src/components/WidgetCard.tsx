import { Plus, ExternalLink, MoreHorizontal } from 'lucide-react';
import type { ReactNode, CSSProperties } from 'react';

interface WidgetCardProps {
  title: string;
  children: ReactNode;
  badge?: ReactNode;
  onAdd?: () => void;
  onOpen?: () => void;
  noBodyPad?: boolean;
  style?: CSSProperties;
  className?: string;
}

export default function WidgetCard({ title, children, badge, onAdd, onOpen, noBodyPad, style, className }: WidgetCardProps) {
  return (
    <div className={`lw-widget-card${className ? ` ${className}` : ''}`} style={{ display: 'flex', flexDirection: 'column', ...style }}>
      {/* Widget header — matches flexible-ui-framework-test WidgetHeader / LunaSectionHeader pattern */}
      <div className="lw-widget-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0, flex: 1 }}>
          <h3 className="lw-widget-header-title">{title}</h3>
          {badge}
        </div>
        <div className="lw-widget-actions">
          {onAdd && (
            <button className="lw-icon-action" title="Add" onClick={onAdd}>
              <Plus size={13} />
            </button>
          )}
          {onOpen && (
            <button className="lw-icon-action" title="Open in full view" onClick={onOpen}>
              <ExternalLink size={13} />
            </button>
          )}
          <button className="lw-icon-action" title="More options">
            <MoreHorizontal size={13} />
          </button>
        </div>
      </div>

      {/* Widget body */}
      <div style={noBodyPad ? { flex: 1, overflow: 'hidden' } : { flex: 1, padding: '0.875rem 1rem' }}>
        {children}
      </div>
    </div>
  );
}
