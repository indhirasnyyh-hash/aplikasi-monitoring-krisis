import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart2,
  CheckCircle2,
  ChevronRight,
  FileText,
  Frown,
  Megaphone,
  Meh,
  Smile,
  TrendingUp,
} from 'lucide-react';
import {
  CrisisActionItem,
  DesignAlternative,
  KeywordTag,
  KeywordTrend,
  NavSection,
  SentimentBreakdown,
  SocialComment,
  TrendPoint,
} from '../../types/crisis';
import { ThemeConfig } from '../ThemeTokens';
import { SentimentDonutChart, SentimentTrendChart } from '../Charts';

interface DashboardViewProps {
  designAlt: DesignAlternative;
  theme: ThemeConfig;
  sentiment: SentimentBreakdown;
  trendData: TrendPoint[];
  keywords: KeywordTrend[];
  comments: SocialComment[];
  actions: CrisisActionItem[];
  crisisActive: boolean;
  crisisReason: string;
  onNavigate: (section: NavSection) => void;
  onSelectKeyword: (keyword: KeywordTag) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  designAlt,
  theme,
  sentiment,
  trendData,
  keywords,
  comments,
  actions,
  crisisActive,
  crisisReason,
  onNavigate,
  onSelectKeyword,
}) => {
  const [trendMode, setTrendMode] = useState<'negative-focus' | 'all-series'>('negative-focus');
  const completedCount = actions.filter((a) => a.completed).length;

  const renderCrisisBanner = (variant: 'clean' | 'dark' | 'modern') => {
    if (!crisisActive) {
      return (
        <div
          className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            variant === 'dark'
              ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200'
              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-sm">
                Status Sentimen Terkendali
              </div>
              <p className="text-xs opacity-85 mt-0.5">
                Sentimen negatif berada di bawah ambang batas krisis ({sentiment.negatif}%). Pemantauan tetap berjalan.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('evaluation')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0"
          >
            Lihat Evaluasi
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      );
    }

    return (
      <div
        role="alert"
        className={`rounded-xl border p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${theme.alertBg} ${theme.alertBorder}`}
      >
        <div className="flex items-start gap-4 min-w-0">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 mt-0.5 ${theme.alertIconBg}`}
          >
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`font-display font-bold text-sm sm:text-base ${theme.alertTitle}`}>
                {variant === 'clean'
                  ? 'Potential Crisis Detected · Potensi Krisis Terdeteksi'
                  : variant === 'dark'
                  ? 'Crisis Alert — Potensi Krisis Terdeteksi'
                  : 'Potensi Krisis Terdeteksi'}
              </span>
              <span className={`text-xs font-mono font-semibold ${theme.alertText}`}>
                · Negatif {sentiment.negatif}%
              </span>
            </div>
            <p className={`text-xs sm:text-sm mt-1 ${theme.alertText}`}>{crisisReason}</p>
            <p className={`text-xs mt-1 opacity-90 ${theme.alertText}`}>
              Kriteria deteksi: Status krisis aktif otomatis apabila sentimen negatif melebihi 60% atau isu ditandai sebagai trending topic krisis.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('monitoring')}
            className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
              variant === 'dark'
                ? 'border-red-500/40 text-red-200 hover:bg-red-500/15'
                : 'border-red-300 bg-white text-red-700 hover:bg-red-50'
            }`}
          >
            Cek Komentar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('response')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors whitespace-nowrap shrink-0"
          >
            Kelola Respons
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  if (designAlt === 'dark') {
    return (
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight ${theme.textPrimary}`}>
              Hi, Team!
            </h2>
            <p className={`text-sm mt-1 ${theme.textMuted}`}>
              Berikut update terbaru untuk Ria Ricis · Isu Karhutla · Data Simulasi (Bukan data media sosial aktual)
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => onNavigate('monitoring')}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#0F172A] border border-slate-800 text-slate-200 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Buka Monitoring
            </button>
            <button
              type="button"
              onClick={() => onNavigate('report')}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-500 transition-colors whitespace-nowrap shrink-0"
            >
              Unduh PR Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-5 flex items-center justify-between ${theme.cardBg} ${theme.cardBorder}`}>
            <div>
              <div className="text-xs font-medium text-slate-400">Sentimen Positif</div>
              <div className="text-3xl font-bold font-mono tabular-nums text-emerald-400 mt-1">
                {sentiment.positif}%
              </div>
              <div className="text-xs text-slate-400 mt-1">Dukungan & empati</div>
            </div>
            <div className="w-11 h-11 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
              <Smile className="w-6 h-6" />
            </div>
          </div>

          <div className={`rounded-xl border p-5 flex items-center justify-between ${theme.cardBg} ${theme.cardBorder}`}>
            <div>
              <div className="text-xs font-medium text-slate-400">Sentimen Netral</div>
              <div className="text-3xl font-bold font-mono tabular-nums text-blue-400 mt-1">
                {sentiment.netral}%
              </div>
              <div className="text-xs text-slate-400 mt-1">Berita & informasi</div>
            </div>
            <div className="w-11 h-11 rounded-full bg-blue-500/15 text-blue-400 flex items-center justify-center shrink-0">
              <Meh className="w-6 h-6" />
            </div>
          </div>

          <div className={`rounded-xl border p-5 flex items-center justify-between ${theme.cardBg} border-red-500/35`}>
            <div>
              <div className="text-xs font-medium text-red-300">Sentimen Negatif</div>
              <div className="text-3xl font-bold font-mono tabular-nums text-red-400 mt-1">
                {sentiment.negatif}%
              </div>
              <div className="text-xs text-red-300/80 mt-1">Kritik publik & eskalasi</div>
            </div>
            <div className="w-11 h-11 rounded-full bg-red-500/15 text-red-400 flex items-center justify-center shrink-0">
              <Frown className="w-6 h-6" />
            </div>
          </div>
        </div>

        {renderCrisisBanner('dark')}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className={`lg:col-span-5 rounded-xl border p-5 ${theme.cardBg} ${theme.cardBorder}`}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className={`text-base font-bold ${theme.textPrimary}`}>Sentimen Overview</h3>
                <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                  Proporsi opini publik saat ini
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('sentiment')}
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0"
              >
                Analisis Lengkap →
              </button>
            </div>
            <SentimentDonutChart sentiment={sentiment} theme="dark" />
          </section>

          <section className={`lg:col-span-7 rounded-xl border p-5 ${theme.cardBg} ${theme.cardBorder}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3 className={`text-base font-bold ${theme.textPrimary}`}>
                  Trend Sentimen (5 Hari Terakhir)
                </h3>
                <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                  Pergerakan intensitas sentimen negatif (1 Jul – 5 Jul)
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#070B14] border border-slate-800">
                <button
                  type="button"
                  onClick={() => setTrendMode('negative-focus')}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    trendMode === 'negative-focus'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Negatif
                </button>
                <button
                  type="button"
                  onClick={() => setTrendMode('all-series')}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    trendMode === 'all-series'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Semua
                </button>
              </div>
            </div>
            <SentimentTrendChart data={trendData} theme="dark" mode={trendMode} />
          </section>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className={`lg:col-span-7 rounded-xl border p-5 ${theme.cardBg} ${theme.cardBorder}`}>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center shrink-0">
                  <Megaphone className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className={`text-base font-bold ${theme.textPrimary}`}>Aksi Tim PR</h3>
                  <p className={`text-sm mt-0.5 ${theme.textMuted}`}>
                    Siapkan klarifikasi & aksi empati Karhutla ({completedCount}/{actions.length} langkah selesai)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('response')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
              >
                Detail
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-800">
              {actions.slice(0, 4).map((act) => (
                <div
                  key={act.id}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-[#0B1222] border border-slate-800/80"
                >
                  <CheckCircle2
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      act.completed ? 'text-emerald-400' : 'text-slate-600'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-200 truncate">{act.category}</div>
                    <div className="text-xs text-slate-400 line-clamp-1 mt-0.5">{act.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className={`lg:col-span-5 rounded-xl border p-5 ${theme.cardBg} ${theme.cardBorder}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className={`text-base font-bold ${theme.textPrimary}`}>Keyword Trending</h3>
              <button
                type="button"
                onClick={() => onNavigate('monitoring')}
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0"
              >
                Lihat Semua →
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {keywords.map((kw) => (
                <button
                  key={kw.keyword}
                  type="button"
                  onClick={() => onSelectKeyword(kw.keyword)}
                  className="p-3 rounded-lg bg-[#0B1222] border border-slate-800 hover:border-blue-500/50 text-left transition-colors"
                >
                  <div className="text-sm font-semibold text-slate-100">{kw.keyword}</div>
                  <div className="flex items-center justify-between mt-1 text-xs font-mono tabular-nums">
                    <span className="text-slate-400">{kw.mentions.toLocaleString('id-ID')}</span>
                    <span className="text-red-400">{kw.changePct}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (designAlt === 'modern') {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className={`text-2xl font-bold tracking-tight ${theme.textPrimary}`}>
              PR Crisis Monitor
            </h2>
            <p className={`text-sm mt-0.5 ${theme.textMuted}`}>
              Monitoring Krisis PR – Ria Ricis · Isu Karhutla · Data Simulasi (Bukan data media sosial aktual)
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('monitoring')}
              className="px-4 py-2 rounded-lg text-xs font-semibold border border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-50 transition-colors whitespace-nowrap shrink-0"
            >
              Monitoring
            </button>
            <button
              type="button"
              onClick={() => onNavigate('response')}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#5B4CE6] text-white hover:bg-[#4B3CD6] transition-colors whitespace-nowrap shrink-0"
            >
              Kelola Respons Krisis
            </button>
          </div>
        </div>

        {/* Visual KPI Cards: 25% Positif, 15% Netral, 60% Negatif */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className={`rounded-2xl border p-5 flex items-center justify-between ${theme.cardBg} ${theme.cardBorder} ${theme.cardShadow}`}>
            <div>
              <div className="text-xs font-semibold text-emerald-700">Sentimen Positif</div>
              <div className="text-3xl font-bold font-mono tabular-nums text-emerald-600 mt-1">
                {sentiment.positif}%
              </div>
              <div className="text-xs text-slate-500 mt-1">Dukungan & empati publik</div>
            </div>
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Smile className="w-6 h-6" />
            </div>
          </div>

          <div className={`rounded-2xl border p-5 flex items-center justify-between ${theme.cardBg} ${theme.cardBorder} ${theme.cardShadow}`}>
            <div>
              <div className="text-xs font-semibold text-blue-700">Sentimen Netral</div>
              <div className="text-3xl font-bold font-mono tabular-nums text-blue-600 mt-1">
                {sentiment.netral}%
              </div>
              <div className="text-xs text-slate-500 mt-1">Pemberitaan & informasi</div>
            </div>
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Meh className="w-6 h-6" />
            </div>
          </div>

          <div className={`rounded-2xl border p-5 flex items-center justify-between ${theme.cardBg} border-rose-200 ${theme.cardShadow}`}>
            <div>
              <div className="text-xs font-semibold text-rose-700">Sentimen Negatif</div>
              <div className="text-3xl font-bold font-mono tabular-nums text-rose-600 mt-1">
                {sentiment.negatif}%
              </div>
              <div className="text-xs text-rose-600/85 mt-1">Kritik & potensi krisis</div>
            </div>
            <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <Frown className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className={`lg:col-span-5 rounded-2xl border p-6 ${theme.cardBg} ${theme.cardBorder} ${theme.cardShadow}`}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className={`text-base font-bold ${theme.textPrimary}`}>Distribusi Sentimen</h3>
                <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                  Total opini terpantau · Data Simulasi
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('sentiment')}
                className="text-xs font-semibold text-[#5B4CE6] hover:underline whitespace-nowrap shrink-0"
              >
                Detail →
              </button>
            </div>
            <SentimentDonutChart sentiment={sentiment} theme="modern" size={180} thickness={24} />
          </section>

          <section className={`lg:col-span-7 rounded-2xl border p-6 ${theme.cardBg} ${theme.cardBorder} ${theme.cardShadow}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className={`text-base font-bold ${theme.textPrimary}`}>Sentiment Trend</h3>
                <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                  Perkembangan sentimen publik 1 Jul – 5 Jul
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('sentiment')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors whitespace-nowrap shrink-0"
              >
                Lihat Detail
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <SentimentTrendChart data={trendData} theme="modern" mode={trendMode} />
          </section>
        </div>

        {renderCrisisBanner('modern')}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <section className={`md:col-span-6 rounded-2xl border p-6 ${theme.cardBg} ${theme.cardBorder} ${theme.cardShadow}`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className={`text-base font-bold ${theme.textPrimary}`}>Trending Keywords</h3>
                <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                  Klik kata kunci untuk memfilter komentar simulasi
                </p>
              </div>
              <TrendingUp className="w-5 h-5 text-indigo-500 shrink-0" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {keywords.map((kw) => (
                <button
                  key={kw.keyword}
                  type="button"
                  onClick={() => onSelectKeyword(kw.keyword)}
                  className="p-3.5 rounded-xl bg-[#F6F7FD] border border-indigo-100 hover:border-indigo-400 text-left transition-colors"
                >
                  <div className="text-sm font-bold text-indigo-950">{kw.keyword}</div>
                  <div className="flex items-center justify-between mt-1.5 text-xs font-mono tabular-nums">
                    <span className="text-slate-600">{kw.mentions.toLocaleString('id-ID')} pos</span>
                    <span className="text-rose-600 font-semibold">{kw.changePct}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className={`md:col-span-6 rounded-2xl border p-6 flex flex-col justify-between ${theme.cardBg} ${theme.cardBorder} ${theme.cardShadow}`}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className={`text-base font-bold ${theme.textPrimary}`}>Laporan Evaluasi PR</h3>
                <p className={`text-xs mt-1 max-w-sm leading-relaxed ${theme.textMuted}`}>
                  Akses ringkasan perkembangan krisis Karhutla, respons tim humas, dan evaluasi pemulihan citra publik.
                </p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                <BarChart2 className="w-7 h-7 text-[#5B4CE6]" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 my-4 py-3 border-y border-indigo-100 text-center">
              <div>
                <div className="text-xs text-slate-500">Positif</div>
                <div className="text-lg font-bold font-mono tabular-nums text-emerald-600">
                  {sentiment.positif}%
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Netral</div>
                <div className="text-lg font-bold font-mono tabular-nums text-blue-600">
                  {sentiment.netral}%
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Negatif</div>
                <div className="text-lg font-bold font-mono tabular-nums text-rose-600">
                  {sentiment.negatif}%
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('report')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#5B4CE6] text-white hover:bg-[#4B3CD6] transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                Lihat Laporan
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // ALTERNATIF 1 — CLEAN & PROFESSIONAL
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-2xl font-bold tracking-tight ${theme.textPrimary}`}>
            PR Crisis Monitor
          </h2>
          <p className={`text-sm mt-0.5 ${theme.textMuted}`}>
            Monitoring Krisis PR – Ria Ricis · Isu Kebakaran Hutan dan Lahan (Karhutla) · Data Simulasi (Bukan data media sosial aktual)
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('monitoring')}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            Pantau Komentar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('report')}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#0F2140] text-white hover:bg-[#19335E] transition-colors whitespace-nowrap shrink-0"
          >
            Buka PR Report
          </button>
        </div>
      </div>

      {/* Three Sentiment Cards: Positif 25%, Netral 15%, Negatif 60% */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-5 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-emerald-800">Positif</div>
            <div className="text-3xl font-bold font-mono tabular-nums text-emerald-700 mt-1">
              {sentiment.positif}%
            </div>
            <div className="text-xs text-emerald-700/80 mt-1">Respons suportif</div>
          </div>
          <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Smile className="w-6 h-6" />
          </div>
        </div>

        <div className="rounded-xl border border-sky-200/80 bg-sky-50/70 p-5 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-sky-900">Netral</div>
            <div className="text-3xl font-bold font-mono tabular-nums text-sky-700 mt-1">
              {sentiment.netral}%
            </div>
            <div className="text-xs text-sky-700/80 mt-1">Berita & informatif</div>
          </div>
          <div className="w-11 h-11 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
            <Meh className="w-6 h-6" />
          </div>
        </div>

        <div className="rounded-xl border border-red-200/90 bg-red-50/75 p-5 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-red-900">Negatif</div>
            <div className="text-3xl font-bold font-mono tabular-nums text-red-700 mt-1">
              {sentiment.negatif}%
            </div>
            <div className="text-xs text-red-700/85 mt-1">Kritik & potensi krisis</div>
          </div>
          <div className="w-11 h-11 rounded-full bg-red-100 text-red-700 flex items-center justify-center shrink-0">
            <Frown className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Sentiment Trend Chart */}
      <section className={`rounded-xl border p-5 sm:p-6 ${theme.cardBg} ${theme.cardBorder} ${theme.cardShadow}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className={`text-base font-bold ${theme.textPrimary}`}>Sentiment Trend</h3>
            <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
              Tren persentase sentimen publik 5 hari terakhir (1 Jul – 5 Jul)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setTrendMode('negative-focus')}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  trendMode === 'negative-focus'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Negatif
              </button>
              <button
                type="button"
                onClick={() => setTrendMode('all-series')}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  trendMode === 'all-series'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Semua Kategori
              </button>
            </div>
          </div>
        </div>
        <SentimentTrendChart data={trendData} theme="clean" mode={trendMode} />
      </section>

      {/* Notification: Potential Crisis Detected */}
      {renderCrisisBanner('clean')}

      {/* Keyword Trending & Recent Comments Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className={`lg:col-span-5 rounded-xl border p-5 ${theme.cardBg} ${theme.cardBorder} ${theme.cardShadow}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-base font-bold ${theme.textPrimary}`}>Keyword Trending</h3>
            <button
              type="button"
              onClick={() => onNavigate('monitoring')}
              className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0"
            >
              Lihat Semua →
            </button>
          </div>
          <div className="space-y-2.5">
            {keywords.map((kw) => (
              <button
                key={kw.keyword}
                type="button"
                onClick={() => onSelectKeyword(kw.keyword)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-blue-50/70 border border-blue-100 hover:border-blue-300 text-left transition-colors"
              >
                <div>
                  <div className="text-sm font-semibold text-[#0F2140]">{kw.keyword}</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Dominan: {kw.dominantSentiment}
                  </div>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <div className="text-sm font-bold text-slate-900">
                    {kw.mentions.toLocaleString('id-ID')}
                  </div>
                  <div className="text-xs font-semibold text-red-600">{kw.changePct}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className={`lg:col-span-7 rounded-xl border p-5 ${theme.cardBg} ${theme.cardBorder} ${theme.cardShadow}`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className={`text-base font-bold ${theme.textPrimary}`}>
                Cuplikan Komentar Simulasi Terbaru
              </h3>
              <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                Sampel opini publik fiktif untuk pemantauan tim PR
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('monitoring')}
              className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0"
            >
              Kelola Feed →
            </button>
          </div>

          <div className="divide-y divide-slate-200">
            {comments.slice(0, 3).map((item) => (
              <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">
                    {item.author} · {item.platform}
                  </span>
                  <span
                    className={`font-semibold ${
                      item.sentiment === 'negatif'
                        ? 'text-red-600'
                        : item.sentiment === 'positif'
                        ? 'text-emerald-600'
                        : 'text-blue-600'
                    }`}
                  >
                    {item.sentiment.charAt(0).toUpperCase() + item.sentiment.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-slate-700 mt-1 line-clamp-2">{item.content}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
