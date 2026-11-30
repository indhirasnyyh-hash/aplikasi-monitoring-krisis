import React from 'react';
import { ArrowDownRight, ArrowUpRight, CheckCircle2, RefreshCw } from 'lucide-react';
import { BASELINE_SENTIMENT, RECOVERY_SENTIMENT } from '../../data/simulationData';
import {
  ClarificationDraft,
  CrisisActionItem,
  DesignAlternative,
  NavSection,
  SentimentBreakdown,
} from '../../types/crisis';
import { ThemeConfig } from '../ThemeTokens';

interface EvaluationViewProps {
  designAlt: DesignAlternative;
  theme: ThemeConfig;
  currentSentiment: SentimentBreakdown;
  actions: CrisisActionItem[];
  clarification: ClarificationDraft;
  onApplyScenario: (scenario: 'baseline' | 'recovery') => void;
  onNavigate: (section: NavSection) => void;
}

export const EvaluationView: React.FC<EvaluationViewProps> = ({
  theme,
  currentSentiment,
  actions,
  clarification,
  onApplyScenario,
  onNavigate,
}) => {
  const completedCount = actions.filter((a) => a.completed).length;

  // Calculate projected or simulated post-PR sentiment based on completed actions
  const progressRatio = completedCount / actions.length;
  const simulatedAfter: SentimentBreakdown =
    currentSentiment.negatif < 40
      ? currentSentiment
      : {
          positif: Math.round(
            BASELINE_SENTIMENT.positif +
              (RECOVERY_SENTIMENT.positif - BASELINE_SENTIMENT.positif) * Math.max(0.5, progressRatio)
          ),
          netral: Math.round(
            BASELINE_SENTIMENT.netral +
              (RECOVERY_SENTIMENT.netral - BASELINE_SENTIMENT.netral) * Math.max(0.5, progressRatio)
          ),
          negatif: 0,
        };

  if (simulatedAfter.negatif === 0) {
    simulatedAfter.negatif = Math.max(0, 100 - simulatedAfter.positif - simulatedAfter.netral);
  }

  const rows: Array<{
    label: string;
    before: number;
    after: number;
    barBefore: string;
    barAfter: string;
    positiveDirection: 'up' | 'down';
  }> = [
    {
      label: 'Sentimen Positif',
      before: BASELINE_SENTIMENT.positif,
      after: simulatedAfter.positif,
      barBefore: 'bg-emerald-300',
      barAfter: 'bg-emerald-500',
      positiveDirection: 'up',
    },
    {
      label: 'Sentimen Netral',
      before: BASELINE_SENTIMENT.netral,
      after: simulatedAfter.netral,
      barBefore: 'bg-blue-300',
      barAfter: 'bg-blue-500',
      positiveDirection: 'up',
    },
    {
      label: 'Sentimen Negatif',
      before: BASELINE_SENTIMENT.negatif,
      after: simulatedAfter.negatif,
      barBefore: 'bg-red-400',
      barAfter: 'bg-rose-600',
      positiveDirection: 'down',
    },
  ];

  const netBefore = BASELINE_SENTIMENT.positif - BASELINE_SENTIMENT.negatif;
  const netAfter = simulatedAfter.positif - simulatedAfter.negatif;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-xl font-bold tracking-tight ${theme.textPrimary}`}>
            Evaluasi Sentimen & Pemulihan Citra
          </h2>
          <p className={`text-sm mt-0.5 ${theme.textMuted}`}>
            Perbandingan sentimen publik sebelum dan sesudah tindakan PR dilakukan · Data Simulasi
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => onApplyScenario('baseline')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${theme.cardBg} ${theme.cardBorder} ${theme.textSecondary}`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset ke Krisis Awal (60% Negatif)
          </button>
          <button
            type="button"
            onClick={() => onApplyScenario('recovery')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 ${theme.accentBg} ${theme.accentHoverBg}`}
          >
            Terapkan Data Pasca-Aksi ke Dashboard
          </button>
        </div>
      </div>

      {/* Summary KPI Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`rounded-xl border p-5 ${theme.cardBg} ${theme.cardBorder}`}>
          <div className={`text-xs font-medium ${theme.textMuted}`}>Net Sentiment Score (NSS)</div>
          <div className="flex items-baseline gap-3 mt-2 font-mono tabular-nums">
            <span className="text-xl font-bold text-red-500">{netBefore}</span>
            <span className={theme.textMuted}>→</span>
            <span className="text-2xl font-bold text-emerald-500">
              {netAfter >= 0 ? `+${netAfter}` : netAfter}
            </span>
          </div>
          <div className={`text-xs mt-1.5 ${theme.textMuted}`}>
            Peningkatan persepsi bersih pasca klarifikasi
          </div>
        </div>

        <div className={`rounded-xl border p-5 ${theme.cardBg} ${theme.cardBorder}`}>
          <div className={`text-xs font-medium ${theme.textMuted}`}>Penurunan Sentimen Negatif</div>
          <div className="flex items-center gap-2 mt-2 font-mono tabular-nums">
            <ArrowDownRight className="w-5 h-5 text-emerald-500" />
            <span className={`text-2xl font-bold ${theme.textPrimary}`}>
              -{BASELINE_SENTIMENT.negatif - simulatedAfter.negatif}%
            </span>
          </div>
          <div className={`text-xs mt-1.5 ${theme.textMuted}`}>
            Dari {BASELINE_SENTIMENT.negatif}% menjadi {simulatedAfter.negatif}%
          </div>
        </div>

        <div className={`rounded-xl border p-5 ${theme.cardBg} ${theme.cardBorder}`}>
          <div className={`text-xs font-medium ${theme.textMuted}`}>Kesiapan Tindakan PR</div>
          <div className="flex items-center gap-2 mt-2 font-mono tabular-nums">
            <ArrowUpRight className="w-5 h-5 text-blue-500" />
            <span className={`text-2xl font-bold ${theme.textPrimary}`}>
              {completedCount}/{actions.length}
            </span>
          </div>
          <div className={`text-xs mt-1.5 ${theme.textMuted}`}>
            Klarifikasi resmi: {clarification.published ? 'Sudah dipublikasikan' : 'Masih draf'}
          </div>
        </div>
      </div>

      {/* Before vs After Grouped Horizontal Bar Comparison */}
      <section className={`rounded-xl border p-6 space-y-6 ${theme.cardBg} ${theme.cardBorder}`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className={`text-base font-bold ${theme.textPrimary}`}>
              Perbandingan Sebelum vs. Sesudah Tindakan PR
            </h3>
            <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
              Dampak langkah aktivasi tim krisis, klarifikasi empatik, dan penyaluran bantuan Karhutla
            </p>
          </div>
          <div className="flex items-center gap-5 text-xs">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-xs bg-slate-400" />
              <span className={theme.textMuted}>Sebelum Aksi PR</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-xs bg-emerald-500" />
              <span className={theme.textPrimary}>Sesudah Aksi PR</span>
            </span>
          </div>
        </div>

        <div className="space-y-6">
          {rows.map((row) => {
            const delta = row.after - row.before;
            const deltaLabel = delta > 0 ? `+${delta}%` : `${delta}%`;
            return (
              <div key={row.label} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className={`font-semibold ${theme.textPrimary}`}>{row.label}</span>
                  <div className="flex items-center gap-3 font-mono tabular-nums text-xs">
                    <span className={theme.textMuted}>Sebelum: {row.before}%</span>
                    <span className={`font-bold ${theme.textPrimary}`}>Sesudah: {row.after}%</span>
                    <span
                      className={`font-semibold ${
                        (row.positiveDirection === 'up' && delta >= 0) ||
                        (row.positiveDirection === 'down' && delta <= 0)
                          ? 'text-emerald-600'
                          : 'text-red-600'
                      }`}
                    >
                      ({deltaLabel})
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className={`w-full h-3 rounded-full overflow-hidden ${theme.isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${row.barBefore}`}
                      style={{ width: `${row.before}%` }}
                    />
                  </div>
                  <div className={`w-full h-3 rounded-full overflow-hidden ${theme.isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${row.barAfter}`}
                      style={{ width: `${row.after}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Strategic Evaluation Takeaways */}
      <section className={`rounded-xl border p-6 ${theme.cardBg} ${theme.cardBorder}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h3 className={`text-base font-bold ${theme.textPrimary}`}>
            Faktor Penentu Pemulihan Citra
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('report')}
            className={`text-xs font-semibold ${theme.accentText} hover:underline whitespace-nowrap shrink-0`}
          >
            Lihat di PR Report →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-lg border p-4 ${theme.subSurfaceBg} ${theme.cardBorder}`}>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
              <span>Respons Cepat & Empatik</span>
            </div>
            <p className={`text-xs mt-2 leading-relaxed ${theme.textSecondary}`}>
              Pengakuan terbuka tanpa pembelaan defensif menurunkan eskalasi kritik warganet di X dan TikTok secara signifikan.
            </p>
          </div>
          <div className={`rounded-lg border p-4 ${theme.subSurfaceBg} ${theme.cardBorder}`}>
            <div className="flex items-center gap-2 text-xs font-bold text-blue-600">
              <CheckCircle2 className="w-4 h-4" />
              <span>Aksi Nyata Bantuan Karhutla</span>
            </div>
            <p className={`text-xs mt-2 leading-relaxed ${theme.textSecondary}`}>
              Distribusi masker N95 dan dukungan posko udara bersih mengalihkan percakapan publik dari kritik menjadi solidaritas.
            </p>
          </div>
          <div className={`rounded-lg border p-4 ${theme.subSurfaceBg} ${theme.cardBorder}`}>
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-600">
              <CheckCircle2 className="w-4 h-4" />
              <span>Transparansi Laporan Publik</span>
            </div>
            <p className={`text-xs mt-2 leading-relaxed ${theme.textSecondary}`}>
              Publikasi penyaluran bantuan berbasis bukti memulihkan kepercayaan audiens serta komunitas penggemar.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
