import { DesignAlternative } from '../types/crisis';

export interface ThemeConfig {
  id: DesignAlternative;
  label: string;
  shortLabel: string;
  subtitle: string;
  pageBg: string;
  sidebarBg: string;
  sidebarText: string;
  sidebarMuted: string;
  sidebarActiveBg: string;
  sidebarActiveText: string;
  sidebarHoverBg: string;
  sidebarBorder: string;
  headerBg: string;
  headerBorder: string;
  cardBg: string;
  cardBorder: string;
  cardShadow: string;
  subSurfaceBg: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentBg: string;
  accentHoverBg: string;
  accentText: string;
  accentSoftBg: string;
  accentSoftText: string;
  accentBorder: string;
  alertBg: string;
  alertBorder: string;
  alertIconBg: string;
  alertTitle: string;
  alertText: string;
  inputBg: string;
  inputBorder: string;
  tableHeaderBg: string;
  rowHoverBg: string;
  divider: string;
  isDark: boolean;
}

export const THEME_CONFIGS: Record<DesignAlternative, ThemeConfig> = {
  clean: {
    id: 'clean',
    label: 'Alternatif 1: Clean & Professional',
    shortLabel: 'Clean & Professional',
    subtitle: 'Putih, Navy & Biru Muda — Tata letak korporat yang bersih dan terstruktur',
    pageBg: 'bg-slate-50',
    sidebarBg: 'bg-[#0F2140]',
    sidebarText: 'text-slate-100',
    sidebarMuted: 'text-slate-400',
    sidebarActiveBg: 'bg-blue-600/25',
    sidebarActiveText: 'text-white',
    sidebarHoverBg: 'hover:bg-white/10',
    sidebarBorder: 'border-white/10',
    headerBg: 'bg-white',
    headerBorder: 'border-slate-200',
    cardBg: 'bg-white',
    cardBorder: 'border-slate-200',
    cardShadow: 'shadow-xs',
    subSurfaceBg: 'bg-slate-50',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-700',
    textMuted: 'text-slate-500',
    accentBg: 'bg-[#1D4ED8]',
    accentHoverBg: 'hover:bg-[#1E40AF]',
    accentText: 'text-[#1D4ED8]',
    accentSoftBg: 'bg-blue-50',
    accentSoftText: 'text-blue-700',
    accentBorder: 'border-blue-200',
    alertBg: 'bg-red-50',
    alertBorder: 'border-red-200',
    alertIconBg: 'bg-red-600',
    alertTitle: 'text-red-900',
    alertText: 'text-red-700',
    inputBg: 'bg-white',
    inputBorder: 'border-slate-300',
    tableHeaderBg: 'bg-slate-50',
    rowHoverBg: 'hover:bg-slate-50/80',
    divider: 'border-slate-200',
    isDark: false,
  },
  dark: {
    id: 'dark',
    label: 'Alternatif 2: Dark Mode',
    shortLabel: 'Dark Mode',
    subtitle: 'Hitam, Navy Gelap & Aksen Merah — Pusat kendali respons krisis',
    pageBg: 'bg-[#070B14]',
    sidebarBg: 'bg-[#0A1120]',
    sidebarText: 'text-slate-100',
    sidebarMuted: 'text-slate-400',
    sidebarActiveBg: 'bg-red-500/15',
    sidebarActiveText: 'text-white',
    sidebarHoverBg: 'hover:bg-slate-800/70',
    sidebarBorder: 'border-slate-800',
    headerBg: 'bg-[#0B1222]',
    headerBorder: 'border-slate-800',
    cardBg: 'bg-[#0F172A]',
    cardBorder: 'border-slate-800',
    cardShadow: 'shadow-none',
    subSurfaceBg: 'bg-[#162036]',
    textPrimary: 'text-slate-50',
    textSecondary: 'text-slate-300',
    textMuted: 'text-slate-400',
    accentBg: 'bg-red-600',
    accentHoverBg: 'hover:bg-red-500',
    accentText: 'text-blue-400',
    accentSoftBg: 'bg-red-500/15',
    accentSoftText: 'text-red-300',
    accentBorder: 'border-red-500/30',
    alertBg: 'bg-[#1F1218]',
    alertBorder: 'border-red-500/40',
    alertIconBg: 'bg-red-600',
    alertTitle: 'text-red-200',
    alertText: 'text-red-300',
    inputBg: 'bg-[#0B1222]',
    inputBorder: 'border-slate-700',
    tableHeaderBg: 'bg-[#131D33]',
    rowHoverBg: 'hover:bg-slate-800/50',
    divider: 'border-slate-800',
    isDark: true,
  },
  modern: {
    id: 'modern',
    label: 'Alternatif 3: Modern & Visual',
    shortLabel: 'Modern & Visual',
    subtitle: 'Putih, Biru & Ungu Muda — Penekanan visualisasi data & grafik interaktif',
    pageBg: 'bg-[#F4F5FB]',
    sidebarBg: 'bg-white',
    sidebarText: 'text-slate-800',
    sidebarMuted: 'text-slate-500',
    sidebarActiveBg: 'bg-indigo-50',
    sidebarActiveText: 'text-indigo-700',
    sidebarHoverBg: 'hover:bg-slate-100',
    sidebarBorder: 'border-indigo-100',
    headerBg: 'bg-white/95',
    headerBorder: 'border-indigo-100',
    cardBg: 'bg-white',
    cardBorder: 'border-indigo-100/90',
    cardShadow: 'shadow-sm',
    subSurfaceBg: 'bg-[#F6F7FD]',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-700',
    textMuted: 'text-slate-500',
    accentBg: 'bg-[#5B4CE6]',
    accentHoverBg: 'hover:bg-[#4B3CD6]',
    accentText: 'text-[#5B4CE6]',
    accentSoftBg: 'bg-indigo-50',
    accentSoftText: 'text-indigo-700',
    accentBorder: 'border-indigo-200',
    alertBg: 'bg-rose-50',
    alertBorder: 'border-rose-200',
    alertIconBg: 'bg-rose-500',
    alertTitle: 'text-rose-900',
    alertText: 'text-rose-700',
    inputBg: 'bg-white',
    inputBorder: 'border-indigo-200',
    tableHeaderBg: 'bg-[#F6F7FD]',
    rowHoverBg: 'hover:bg-indigo-50/40',
    divider: 'border-indigo-100',
    isDark: false,
  },
};
