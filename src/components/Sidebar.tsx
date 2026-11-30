import React from 'react';
import {
  Activity,
  BarChart3,
  FileText,
  Home,
  Search,
  Settings,
  Shield,
  ShieldAlert,
  X,
} from 'lucide-react';
import { DesignAlternative, NavSection } from '../types/crisis';
import { ThemeConfig } from './ThemeTokens';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  theme: ThemeConfig;
  designAlt: DesignAlternative;
  crisisActive: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const NAV_ITEMS: Array<{
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'monitoring', label: 'Monitoring', icon: Search },
  { id: 'sentiment', label: 'Sentiment Analysis', icon: BarChart3 },
  { id: 'response', label: 'Crisis Response', icon: ShieldAlert },
  { id: 'evaluation', label: 'Evaluation', icon: Activity },
  { id: 'report', label: 'PR Report', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  theme,
  designAlt,
  crisisActive,
  mobileOpen,
  onCloseMobile,
}) => {
  const handleSelect = (id: NavSection) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const brandIconBg =
    designAlt === 'modern'
      ? 'bg-indigo-600 text-white'
      : designAlt === 'dark'
      ? 'bg-red-600 text-white'
      : 'bg-blue-500 text-white';

  const navContent = (
    <div className="flex flex-col h-full">
      <div className={`flex items-center justify-between px-5 py-5 border-b ${theme.sidebarBorder}`}>
        <div className="flex items-center gap-3 min-w-0">
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${brandIconBg}`}>
            <Shield className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className={`font-display font-bold text-sm leading-tight truncate ${theme.sidebarText}`}>
              PR Crisis Monitor
            </div>
            <div className={`text-xs truncate ${theme.sidebarMuted}`}>
              Studi Kasus Ria Ricis
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className={`lg:hidden p-1.5 rounded-lg ${theme.sidebarMuted} ${theme.sidebarHoverBg}`}
          aria-label="Tutup menu navigasi"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Navigasi utama">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                isActive
                  ? `${theme.sidebarActiveBg} ${theme.sidebarActiveText} font-semibold`
                  : `${theme.sidebarMuted} ${theme.sidebarHoverBg} hover:${theme.sidebarText}`
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.id === 'response' && crisisActive && (
                <span
                  className={`text-[11px] font-semibold font-mono px-1.5 py-0.5 rounded ${
                    designAlt === 'dark'
                      ? 'bg-red-500/20 text-red-300'
                      : designAlt === 'modern'
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-red-500/20 text-red-200'
                  }`}
                >
                  Siaga
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className={`px-5 py-4 border-t text-xs ${theme.sidebarBorder} ${theme.sidebarMuted}`}>
        <div className="font-medium">Isu: Karhutla</div>
        <div className="mt-0.5 opacity-80">Mode: Data Simulasi</div>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r ${theme.sidebarBg} ${theme.sidebarBorder}`}
      >
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside
            className={`relative z-10 w-64 max-w-[80vw] h-full border-r ${theme.sidebarBg} ${theme.sidebarBorder}`}
          >
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
};
