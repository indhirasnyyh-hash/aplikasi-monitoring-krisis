import React from 'react';
import { AlertTriangle, CheckCircle2, Sliders } from 'lucide-react';
import {
  BASELINE_SENTIMENT,
  ESCALATION_SENTIMENT,
  RECOVERY_SENTIMENT,
} from '../../data/simulationData';
import {
  DesignAlternative,
  SentimentBreakdown,
  SimulationSettings,
} from '../../types/crisis';
import { ThemeConfig } from '../ThemeTokens';

interface SettingsViewProps {
  designAlt: DesignAlternative;
  onSelectDesign: (alt: DesignAlternative) => void;
  theme: ThemeConfig;
  settings: SimulationSettings;
  onUpdateSettings: (next: SimulationSettings) => void;
  sentiment: SentimentBreakdown;
  onUpdateSentiment: (next: SentimentBreakdown) => void;
  crisisActive: boolean;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  designAlt,
  onSelectDesign,
  theme,
  settings,
  onUpdateSettings,
  sentiment,
  onUpdateSentiment,
  crisisActive,
}) => {
  const applyScenario = (scenario: 'baseline' | 'escalation' | 'recovery') => {
    if (scenario === 'baseline') {
      onUpdateSentiment(BASELINE_SENTIMENT);
      onUpdateSettings({
        ...settings,
        activeScenario: 'baseline',
        isTrendingCrisis: true,
        negativeThreshold: 60,
      });
    } else if (scenario === 'escalation') {
      onUpdateSentiment(ESCALATION_SENTIMENT);
      onUpdateSettings({
        ...settings,
        activeScenario: 'escalation',
        isTrendingCrisis: true,
      });
    } else {
      onUpdateSentiment(RECOVERY_SENTIMENT);
      onUpdateSettings({
        ...settings,
        activeScenario: 'recovery',
        isTrendingCrisis: false,
      });
    }
  };

  const handleNegativeSlider = (negValue: number) => {
    const remaining = 100 - negValue;
    const pos = Math.round(remaining * 0.62);
    const neu = Math.max(0, remaining - pos);
    onUpdateSentiment({
      positif: pos,
      netral: neu,
      negatif: negValue,
    });
    onUpdateSettings({ ...settings, activeScenario: 'custom' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-xl font-bold tracking-tight ${theme.textPrimary}`}>
          Pengaturan Monitoring & Parameter Simulasi
        </h2>
        <p className={`text-sm mt-0.5 ${theme.textMuted}`}>
          Atur ambang batas Crisis Alert, status trending topic krisis, dan skenario simulasi data
        </p>
      </div>

      {/* Live Crisis Alert Status Preview */}
      <section
        className={`rounded-xl border p-5 flex items-center justify-between gap-4 ${
          crisisActive ? `${theme.alertBg} ${theme.alertBorder}` : `${theme.cardBg} ${theme.cardBorder}`
        }`}
      >
        <div className="flex items-center gap-3.5">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center text-white shrink-0 ${
              crisisActive ? 'bg-red-600' : 'bg-emerald-600'
            }`}
          >
            {crisisActive ? <AlertTriangle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
          </div>
          <div>
            <div className={`text-sm font-bold ${crisisActive ? theme.alertTitle : theme.textPrimary}`}>
              Status Crisis Alert Saat Ini: {crisisActive ? 'AKTIF' : 'NONAKTIF (Terkendali)'}
            </div>
            <p className={`text-xs mt-0.5 ${crisisActive ? theme.alertText : theme.textMuted}`}>
              Sentimen Negatif: {sentiment.negatif}% · Ambang Batas: {settings.negativeThreshold}% · Trending Topic Krisis:{' '}
              {settings.isTrendingCrisis ? 'Ya' : 'Tidak'}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scenario Presets & Sentiment Simulation */}
        <section className={`lg:col-span-7 rounded-xl border p-6 space-y-5 ${theme.cardBg} ${theme.cardBorder}`}>
          <div className="flex items-center gap-2">
            <Sliders className={`w-4 h-4 ${theme.accentText}`} />
            <h3 className={`text-base font-bold ${theme.textPrimary}`}>
              Skenario Simulasi Data Sentimen
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => applyScenario('baseline')}
              className={`p-3.5 rounded-xl border text-left transition-colors ${
                settings.activeScenario === 'baseline'
                  ? `${theme.accentSoftBg} ${theme.accentBorder}`
                  : `${theme.subSurfaceBg} ${theme.cardBorder}`
              }`}
            >
              <div className={`text-xs font-bold ${theme.textPrimary}`}>Krisis Awal (Default)</div>
              <div className={`text-xs font-mono tabular-nums mt-1 ${theme.textMuted}`}>
                25% Pos · 15% Net · 60% Neg
              </div>
            </button>

            <button
              type="button"
              onClick={() => applyScenario('escalation')}
              className={`p-3.5 rounded-xl border text-left transition-colors ${
                settings.activeScenario === 'escalation'
                  ? `${theme.accentSoftBg} ${theme.accentBorder}`
                  : `${theme.subSurfaceBg} ${theme.cardBorder}`
              }`}
            >
              <div className={`text-xs font-bold ${theme.textPrimary}`}>Eskalasi Kritis</div>
              <div className={`text-xs font-mono tabular-nums mt-1 ${theme.textMuted}`}>
                15% Pos · 15% Net · 70% Neg
              </div>
            </button>

            <button
              type="button"
              onClick={() => applyScenario('recovery')}
              className={`p-3.5 rounded-xl border text-left transition-colors ${
                settings.activeScenario === 'recovery'
                  ? `${theme.accentSoftBg} ${theme.accentBorder}`
                  : `${theme.subSurfaceBg} ${theme.cardBorder}`
              }`}
            >
              <div className={`text-xs font-bold ${theme.textPrimary}`}>Pasca Aksi PR</div>
              <div className={`text-xs font-mono tabular-nums mt-1 ${theme.textMuted}`}>
                52% Pos · 28% Net · 20% Neg
              </div>
            </button>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className={`font-semibold ${theme.textSecondary}`}>
                  Uji Persentase Sentimen Negatif Simulasi
                </span>
                <span className="font-mono tabular-nums font-bold text-red-500">
                  {sentiment.negatif}%
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={85}
                value={sentiment.negatif}
                onChange={(e) => handleNegativeSlider(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className={`flex justify-between text-[11px] font-mono tabular-nums mt-1 ${theme.textMuted}`}>
                <span>Positif: {sentiment.positif}%</span>
                <span>Netral: {sentiment.netral}%</span>
                <span>Negatif: {sentiment.negatif}%</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className={`font-semibold ${theme.textSecondary}`}>
                  Ambang Batas Pemicu Crisis Alert
                </span>
                <span className={`font-mono tabular-nums font-bold ${theme.accentText}`}>
                  &ge; {settings.negativeThreshold}%
                </span>
              </div>
              <input
                type="range"
                min={40}
                max={80}
                value={settings.negativeThreshold}
                onChange={(e) =>
                  onUpdateSettings({
                    ...settings,
                    negativeThreshold: Number(e.target.value),
                  })
                }
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>
          </div>
        </section>

        {/* Crisis Rules & Design Alternative Selector */}
        <section className={`lg:col-span-5 rounded-xl border p-6 space-y-5 ${theme.cardBg} ${theme.cardBorder}`}>
          <h3 className={`text-base font-bold ${theme.textPrimary}`}>
            Aturan Peringatan & Tema Desain
          </h3>

          <div className="space-y-3">
            <label className={`flex items-center justify-between gap-3 p-3.5 rounded-lg border cursor-pointer ${theme.subSurfaceBg} ${theme.cardBorder}`}>
              <div>
                <div className={`text-sm font-semibold ${theme.textPrimary}`}>
                  Tandai Sebagai Trending Topic Krisis
                </div>
                <div className={`text-xs ${theme.textMuted}`}>
                  Aktifkan Crisis Alert otomatis bila isu masuk daftar trending krisis
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.isTrendingCrisis}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, isTrendingCrisis: e.target.checked })
                }
                className="w-4 h-4 accent-blue-600 shrink-0"
              />
            </label>

            <label className={`flex items-center justify-between gap-3 p-3.5 rounded-lg border cursor-pointer ${theme.subSurfaceBg} ${theme.cardBorder}`}>
              <div>
                <div className={`text-sm font-semibold ${theme.textPrimary}`}>
                  Eskalasi Otomatis Komentar Negatif
                </div>
                <div className={`text-xs ${theme.textMuted}`}>
                  Tandai komentar dengan jangkauan tinggi ke tim respons krisis
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.autoEscalateNegative}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, autoEscalateNegative: e.target.checked })
                }
                className="w-4 h-4 accent-blue-600 shrink-0"
              />
            </label>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className={`text-xs font-semibold ${theme.textSecondary}`}>
              Alternatif Desain Aktif
            </div>
            {(
              [
                { id: 'clean', name: 'Alternatif 1 — Clean & Professional' },
                { id: 'dark', name: 'Alternatif 2 — Dark Mode Command Center' },
                { id: 'modern', name: 'Alternatif 3 — Modern & Visual' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectDesign(opt.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs font-semibold transition-colors ${
                  designAlt === opt.id
                    ? `${theme.accentBg} text-white border-transparent`
                    : `${theme.subSurfaceBg} ${theme.cardBorder} ${theme.textSecondary}`
                }`}
              >
                {opt.name}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
