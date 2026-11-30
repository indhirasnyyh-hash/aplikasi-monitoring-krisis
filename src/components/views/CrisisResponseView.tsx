import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  HeartHandshake,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { CLARIFICATION_TEMPLATES } from '../../data/simulationData';
import {
  ClarificationDraft,
  CrisisActionItem,
  DesignAlternative,
  NavSection,
} from '../../types/crisis';
import { ThemeConfig } from '../ThemeTokens';

interface CrisisResponseViewProps {
  designAlt: DesignAlternative;
  theme: ThemeConfig;
  crisisTeamActive: boolean;
  onToggleCrisisTeam: () => void;
  actions: CrisisActionItem[];
  onToggleAction: (id: string) => void;
  clarification: ClarificationDraft;
  onUpdateClarification: (draft: ClarificationDraft) => void;
  onPublishClarification: () => void;
  onApplyRecoverySimulation: () => void;
  onNavigate: (section: NavSection) => void;
}

const TONES: ClarificationDraft['tone'][] = [
  'Empatik & Transparan',
  'Informatif',
  'Kolaboratif',
];

export const CrisisResponseView: React.FC<CrisisResponseViewProps> = ({
  theme,
  crisisTeamActive,
  onToggleCrisisTeam,
  actions,
  onToggleAction,
  clarification,
  onUpdateClarification,
  onPublishClarification,
  onApplyRecoverySimulation,
  onNavigate,
}) => {
  const completedCount = actions.filter((a) => a.completed).length;

  const handleToneChange = (tone: ClarificationDraft['tone']) => {
    const tpl = CLARIFICATION_TEMPLATES[tone];
    onUpdateClarification({
      ...clarification,
      tone,
      headline: tpl.headline,
      body: tpl.body,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-xl font-bold tracking-tight ${theme.textPrimary}`}>
            Manajemen Respons Krisis PR
          </h2>
          <p className={`text-sm mt-0.5 ${theme.textMuted}`}>
            Aktivasi tim krisis humas, penyusunan klarifikasi, aksi empati Karhutla, dan publikasi bantuan
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onApplyRecoverySimulation();
            onNavigate('evaluation');
          }}
          className={`px-4 py-2 rounded-lg text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 ${theme.accentBg} ${theme.accentHoverBg}`}
        >
          Simulasikan Dampak Pemulihan →
        </button>
      </div>

      {/* Crisis Team Activation Card */}
      <section className={`rounded-xl border p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${theme.cardBg} ${theme.cardBorder}`}>
        <div className="flex items-start gap-4">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              crisisTeamActive
                ? 'bg-emerald-600 text-white'
                : 'bg-amber-500 text-white'
            }`}
          >
            {crisisTeamActive ? <ShieldCheck className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h3 className={`text-base font-bold ${theme.textPrimary}`}>
                Status Tim Krisis Humas
              </h3>
              <span
                className={`text-xs font-semibold ${
                  crisisTeamActive ? 'text-emerald-600' : 'text-amber-600'
                }`}
              >
                · {crisisTeamActive ? 'Aktif (Mode Siaga Penuh)' : 'Belum Diaktifkan'}
              </span>
            </div>
            <p className={`text-sm mt-1 ${theme.textMuted}`}>
              Gugus tugas komunikasi krisis memantau sentimen real-time dan mengoordinasikan pernyataan resmi manajemen.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleCrisisTeam}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            crisisTeamActive
              ? 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              : `${theme.accentBg} text-white ${theme.accentHoverBg}`
          }`}
        >
          {crisisTeamActive ? 'Nonaktifkan Mode Siaga' : 'Aktifkan Tim Krisis'}
        </button>
      </section>

      {/* 4 Core Pillars of PR Crisis Response */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((pillar, idx) => (
          <div
            key={pillar.id}
            className={`rounded-xl border p-4 ${theme.cardBg} ${theme.cardBorder}`}
          >
            <div className="flex items-center justify-between text-xs">
              <span className={`font-mono font-bold ${theme.accentText}`}>
                0{idx + 1}. {pillar.category}
              </span>
              <span
                className={`font-semibold ${
                  pillar.completed ? 'text-emerald-600' : 'text-amber-600'
                }`}
              >
                {pillar.completed ? 'Selesai' : 'Berjalan'}
              </span>
            </div>
            <div className={`text-sm font-bold mt-2 line-clamp-2 ${theme.textPrimary}`}>
              {pillar.title}
            </div>
            <div className={`text-xs mt-1.5 ${theme.textMuted}`}>{pillar.assignee}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Action Plan Checklist */}
        <section className={`lg:col-span-6 rounded-xl border p-5 sm:p-6 space-y-4 ${theme.cardBg} ${theme.cardBorder}`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`text-base font-bold ${theme.textPrimary}`}>
                Daftar Aksi Empati & Penanganan Krisis
              </h3>
              <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                Klik langkah di bawah untuk menandai penyelesaian aksi PR
              </p>
            </div>
            <span className={`text-sm font-bold font-mono tabular-nums ${theme.accentText}`}>
              {completedCount}/{actions.length}
            </span>
          </div>

          <div className="space-y-3">
            {actions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleAction(item.id)}
                className={`w-full text-left rounded-xl border p-4 transition-colors flex items-start gap-3.5 ${
                  item.completed
                    ? theme.isDark
                      ? 'bg-emerald-950/25 border-emerald-500/35'
                      : 'bg-emerald-50/70 border-emerald-200'
                    : `${theme.subSurfaceBg} ${theme.cardBorder}`
                }`}
              >
                {item.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <Circle className={`w-5 h-5 shrink-0 mt-0.5 ${theme.textMuted}`} />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`font-semibold ${theme.accentText}`}>{item.category}</span>
                    <span className={theme.textMuted}>{item.updatedAt}</span>
                  </div>
                  <div className={`text-sm font-bold mt-1 ${theme.textPrimary}`}>
                    {item.title}
                  </div>
                  <p className={`text-xs mt-1 leading-relaxed ${theme.textSecondary}`}>
                    {item.description}
                  </p>
                  <div className={`text-xs mt-2 flex items-center gap-1.5 ${theme.textMuted}`}>
                    <Users className="w-3.5 h-3.5" />
                    <span>Penanggung jawab: {item.assignee}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Official Clarification Composer */}
        <section className={`lg:col-span-6 rounded-xl border p-5 sm:p-6 space-y-4 ${theme.cardBg} ${theme.cardBorder}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className={`text-base font-bold ${theme.textPrimary}`}>
                Penyusunan Klarifikasi & Publikasi Bantuan
              </h3>
              <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                Sesuaikan nada komunikasi resmi sebelum dipublikasikan ke media sosial
              </p>
            </div>
            {clarification.published && (
              <span className="text-xs font-semibold text-emerald-600">
                Dipublikasikan · {clarification.publishedAt}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TONES.map((tone) => (
              <button
                key={tone}
                type="button"
                onClick={() => handleToneChange(tone)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  clarification.tone === tone
                    ? `${theme.accentBg} text-white border-transparent`
                    : `${theme.subSurfaceBg} ${theme.cardBorder} ${theme.textSecondary}`
                }`}
              >
                {tone}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${theme.textSecondary}`}>
                Judul Pernyataan Resmi
              </label>
              <input
                type="text"
                value={clarification.headline}
                onChange={(e) =>
                  onUpdateClarification({ ...clarification, headline: e.target.value })
                }
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm font-medium ${theme.inputBg} ${theme.inputBorder} ${theme.textPrimary}`}
              />
            </div>

            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${theme.textSecondary}`}>
                Naskah Klarifikasi & Komitmen Empati Karhutla
              </label>
              <textarea
                rows={6}
                value={clarification.body}
                onChange={(e) =>
                  onUpdateClarification({ ...clarification, body: e.target.value })
                }
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm leading-relaxed ${theme.inputBg} ${theme.inputBorder} ${theme.textPrimary}`}
              />
            </div>
          </div>

          <div className={`rounded-lg border p-3.5 flex items-start gap-3 ${theme.subSurfaceBg} ${theme.cardBorder}`}>
            <HeartHandshake className={`w-5 h-5 shrink-0 mt-0.5 ${theme.accentText}`} />
            <div className="text-xs leading-relaxed">
              <div className={`font-bold ${theme.textPrimary}`}>
                Rencana Publikasi Aksi Bantuan Karhutla
              </div>
              <div className={theme.textMuted}>
                Paket penyaluran 5.000 masker N95, penjernih udara posko kesehatan, dan laporan penyaluran transparan siap dilampirkan pada rilis resmi.
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onPublishClarification}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 ${
                clarification.published
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : `${theme.accentBg} ${theme.accentHoverBg}`
              }`}
            >
              <Send className="w-4 h-4" />
              {clarification.published
                ? 'Perbarui Publikasi Klarifikasi'
                : 'Publikasikan Klarifikasi & Aksi Bantuan'}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
