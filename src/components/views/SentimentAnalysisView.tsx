import React, { useState } from 'react';
import { PLATFORM_STATS } from '../../data/simulationData';
import { DesignAlternative, SentimentBreakdown, SocialComment, TrendPoint } from '../../types/crisis';
import { SentimentDonutChart, SentimentTrendChart } from '../Charts';
import { ThemeConfig } from '../ThemeTokens';

interface SentimentAnalysisViewProps {
  designAlt: DesignAlternative;
  theme: ThemeConfig;
  sentiment: SentimentBreakdown;
  trendData: TrendPoint[];
  comments: SocialComment[];
}

export const SentimentAnalysisView: React.FC<SentimentAnalysisViewProps> = ({
  designAlt,
  theme,
  sentiment,
  trendData,
  comments,
}) => {
  const [trendMode, setTrendMode] = useState<'negative-focus' | 'all-series'>('all-series');

  const positiveSamples = comments.filter((c) => c.sentiment === 'positif').slice(0, 2);
  const neutralSamples = comments.filter((c) => c.sentiment === 'netral').slice(0, 2);
  const negativeSamples = comments.filter((c) => c.sentiment === 'negatif').slice(0, 2);

  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-xl font-bold tracking-tight ${theme.textPrimary}`}>
          Analisis Sentimen Publik
        </h2>
        <p className={`text-sm mt-0.5 ${theme.textMuted}`}>
          Klasifikasi opini media sosial menjadi kategori Positif, Netral, dan Negatif · Data Simulasi
        </p>
      </div>

      {/* Distribution & Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className={`lg:col-span-5 rounded-xl border p-6 ${theme.cardBg} ${theme.cardBorder}`}>
          <h3 className={`text-base font-bold mb-1 ${theme.textPrimary}`}>
            Proporsi Sentimen Total
          </h3>
          <p className={`text-xs mb-5 ${theme.textMuted}`}>
            Arahkan kursor pada grafik untuk melihat rincian per kategori
          </p>
          <SentimentDonutChart sentiment={sentiment} theme={designAlt} size={184} thickness={24} />
        </section>

        <section className={`lg:col-span-7 rounded-xl border p-6 ${theme.cardBg} ${theme.cardBorder}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h3 className={`text-base font-bold ${theme.textPrimary}`}>
                Dinamika Sentimen Harian
              </h3>
              <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                Perbandingan tren Negatif, Positif, dan Netral (1 Jul – 5 Jul)
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setTrendMode('all-series')}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  trendMode === 'all-series'
                    ? `${theme.accentBg} text-white`
                    : theme.textMuted
                }`}
              >
                Semua Kategori
              </button>
              <button
                type="button"
                onClick={() => setTrendMode('negative-focus')}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  trendMode === 'negative-focus'
                    ? `${theme.accentBg} text-white`
                    : theme.textMuted
                }`}
              >
                Fokus Negatif
              </button>
            </div>
          </div>
          <SentimentTrendChart data={trendData} theme={designAlt} mode={trendMode} height={220} />
        </section>
      </div>

      {/* Platform Breakdown */}
      <section className={`rounded-xl border p-6 ${theme.cardBg} ${theme.cardBorder}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h3 className={`text-base font-bold ${theme.textPrimary}`}>
              Distribusi Percakapan per Platform
            </h3>
            <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
              Volume sebutan dan rasio sentimen negatif di setiap kanal media sosial
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PLATFORM_STATS.map((p) => (
            <div
              key={p.platform}
              className={`rounded-lg border p-4 ${theme.subSurfaceBg} ${theme.cardBorder}`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-sm font-bold ${theme.textPrimary}`}>{p.platform}</span>
                <span className={`text-xs font-mono tabular-nums ${theme.textMuted}`}>
                  {p.share}% pangsa
                </span>
              </div>
              <div className={`text-2xl font-bold font-mono tabular-nums mt-2 ${theme.textPrimary}`}>
                {p.volume.toLocaleString('id-ID')}
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className={theme.textMuted}>Rasio Negatif</span>
                  <span className="font-mono tabular-nums font-semibold text-red-500">
                    {p.negativeRatio}%
                  </span>
                </div>
                <div className={`w-full h-2 rounded-full overflow-hidden ${theme.isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                  <div
                    className="h-full bg-red-500 rounded-full"
                    style={{ width: `${p.negativeRatio}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categorized Sample Comments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className={`rounded-xl border p-5 ${theme.cardBg} ${theme.cardBorder}`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <h4 className="text-sm font-bold text-emerald-600">Kategori Positif</h4>
            <span className="text-sm font-bold font-mono tabular-nums text-emerald-600">
              {sentiment.positif}%
            </span>
          </div>
          <div className="space-y-3 mt-3">
            {positiveSamples.map((c) => (
              <div key={c.id} className={`p-3 rounded-lg ${theme.subSurfaceBg}`}>
                <div className={`text-xs font-semibold ${theme.textPrimary}`}>
                  {c.author} · {c.platform}
                </div>
                <p className={`text-xs mt-1 leading-relaxed ${theme.textSecondary}`}>{c.content}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={`rounded-xl border p-5 ${theme.cardBg} ${theme.cardBorder}`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <h4 className="text-sm font-bold text-blue-600">Kategori Netral</h4>
            <span className="text-sm font-bold font-mono tabular-nums text-blue-600">
              {sentiment.netral}%
            </span>
          </div>
          <div className="space-y-3 mt-3">
            {neutralSamples.map((c) => (
              <div key={c.id} className={`p-3 rounded-lg ${theme.subSurfaceBg}`}>
                <div className={`text-xs font-semibold ${theme.textPrimary}`}>
                  {c.author} · {c.platform}
                </div>
                <p className={`text-xs mt-1 leading-relaxed ${theme.textSecondary}`}>{c.content}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={`rounded-xl border p-5 ${theme.cardBg} ${theme.cardBorder}`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <h4 className="text-sm font-bold text-red-600">Kategori Negatif</h4>
            <span className="text-sm font-bold font-mono tabular-nums text-red-600">
              {sentiment.negatif}%
            </span>
          </div>
          <div className="space-y-3 mt-3">
            {negativeSamples.map((c) => (
              <div key={c.id} className={`p-3 rounded-lg ${theme.subSurfaceBg}`}>
                <div className={`text-xs font-semibold ${theme.textPrimary}`}>
                  {c.author} · {c.platform}
                </div>
                <p className={`text-xs mt-1 leading-relaxed ${theme.textSecondary}`}>{c.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
