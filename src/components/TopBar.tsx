import React from 'react';
import { AlertTriangle, Menu } from 'lucide-react';
import { DesignAlternative, NavSection } from '../types/crisis';
import { ThemeConfig } from './ThemeTokens';
import { NAV_ITEMS } from './Sidebar';

interface TopBarProps {
  activeSection: NavSection;
  designAlt: DesignAlternative;
  onSelectDesign: (alt: DesignAlternative) => void;
  theme: ThemeConfig;
  crisisActive: boolean;
  onOpenMobileNav: () => void;
  onGoToCrisis: () => void;
}

const DESIGN_OPTIONS: Array<{ id: DesignAlternative; label: string; short: string }> = [
  { id: 'clean', label: 'Alternatif 1 · Clean & Professional', short: '1. Clean' },
  { id: 'dark', label: 'Alternatif 2 · Dark Mode', short: '2. Dark Mode' },
  { id: 'modern', label: 'Alternatif 3 · Modern & Visual', short: '3. Modern' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  designAlt,
  onSelectDesign,
  theme,
  crisisActive,
  onOpenMobileNav,
  onGoToCrisis,
}) => {
  const currentTitle = NAV_ITEMS.find((n) => n.id === activeSection)?.label || 'Dashboard';

  return (
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur-sm ${theme.headerBg} ${theme.headerBorder}`}
    >
      <div className="px-4 sm:px-6 py-3 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onOpenMobileNav}
              className={`lg:hidden p-2 rounded-lg border ${theme.cardBorder} ${theme.textPrimary}`}
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className={`text-lg font-bold tracking-tight truncate ${theme.textPrimary}`}>
                  {currentTitle}
                </h1>
                <span className={`text-xs ${theme.textMuted}`} aria-hidden="true">
                  ·
                </span>
                <span className={`text-xs font-medium ${theme.textMuted}`}>
                  Studi Kasus Ria Ricis (Karhutla)
                </span>
                <span className={`text-xs ${theme.textMuted}`} aria-hidden="true">
                  ·
                </span>
                <span className={`text-xs font-semibold ${theme.accentText}`}>
                  Data Simulasi
                </span>
              </div>
            </div>
          </div>

          {crisisActive && (
            <button
              type="button"
              onClick={onGoToCrisis}
              className={`xl:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                designAlt === 'dark'
                  ? 'bg-red-600 text-white hover:bg-red-500'
                  : 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-100'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Crisis Alert
            </button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 overflow-x-auto">
          <div
            role="tablist"
            aria-label="Pilihan alternatif desain dashboard"
            className={`inline-flex items-center gap-1 p-1 rounded-lg border shrink-0 ${
              designAlt === 'dark'
                ? 'bg-[#070B14] border-slate-800'
                : designAlt === 'modern'
                ? 'bg-indigo-50/70 border-indigo-100'
                : 'bg-slate-100 border-slate-200'
            }`}
          >
            {DESIGN_OPTIONS.map((opt) => {
              const active = designAlt === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectDesign(opt.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-500 ${
                    active
                      ? designAlt === 'dark'
                        ? 'bg-red-600 text-white'
                        : designAlt === 'modern'
                        ? 'bg-[#5B4CE6] text-white shadow-xs'
                        : 'bg-[#0F2140] text-white shadow-xs'
                      : designAlt === 'dark'
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="hidden sm:inline">{opt.label}</span>
                  <span className="sm:hidden">{opt.short}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};
