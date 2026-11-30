import React, { useState } from 'react';
import { Check, Download, Printer } from 'lucide-react';
import { BASELINE_SENTIMENT, RECOVERY_SENTIMENT } from '../../data/simulationData';
import {
  ClarificationDraft,
  CrisisActionItem,
  DesignAlternative,
  KeywordTrend,
  SentimentBreakdown,
} from '../../types/crisis';
import { ThemeConfig } from '../ThemeTokens';

interface ReportViewProps {
  designAlt: DesignAlternative;
  theme: ThemeConfig;
  sentiment: SentimentBreakdown;
  keywords: KeywordTrend[];
  actions: CrisisActionItem[];
  clarification: ClarificationDraft;
  crisisActive: boolean;
}

export const ReportView: React.FC<ReportViewProps> = ({
  theme,
  sentiment,
  keywords,
  actions,
  clarification,
  crisisActive,
}) => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadTxt = () => {
    const completed = actions.filter((a) => a.completed).map((a) => `- [Selesai] ${a.title}`);
    const pending = actions.filter((a) => !a.completed).map((a) => `- [Dalam Proses] ${a.title}`);
    const content = [
      'LAPORAN MONITORING & RESPONS KRISIS PUBLIC RELATIONS',
      '======================================================',
      'Aplikasi: PR Crisis Monitor (Data Simulasi)',
      'Studi Kasus: Ria Ricis — Isu Kebakaran Hutan dan Lahan (Karhutla)',
      `Status Crisis Alert: ${crisisActive ? 'AKTIF (Perlu Respons Cepat)' : 'TERKENDALI'}`,
      '',
      '1. RINGKASAN SENTIMEN SAAT INI',
      `- Positif : ${sentiment.positif}%`,
      `- Netral  : ${sentiment.netral}%`,
      `- Negatif : ${sentiment.negatif}%`,
      '',
      '2. KATA KUNCI TRENDING',
      ...keywords.map(
        (k) => `- ${k.keyword}: ${k.mentions.toLocaleString('id-ID')} sebutan (${k.changePct})`
      ),
      '',
      '3. TINDAKAN KOMUNIKASI & EMPATI PR',
      ...completed,
      ...pending,
      `Status Klarifikasi Resmi: ${clarification.published ? 'Sudah Dipublikasikan' : 'Masih Draf'}`,
      `Judul Klarifikasi: ${clarification.headline}`,
      '',
      '4. EVALUASI PEMULIHAN CITRA (BASELINE VS TARGET PASCA-AKSI)',
      `- Baseline Krisis : Positif ${BASELINE_SENTIMENT.positif}% | Netral ${BASELINE_SENTIMENT.netral}% | Negatif ${BASELINE_SENTIMENT.negatif}%`,
      `- Proyeksi Pemulihan: Positif ${RECOVERY_SENTIMENT.positif}% | Netral ${RECOVERY_SENTIMENT.netral}% | Negatif ${RECOVERY_SENTIMENT.negatif}%`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'PR_Crisis_Report_Ria_Ricis_Karhutla_Simulasi.txt';
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h2 className={`text-xl font-bold tracking-tight ${theme.textPrimary}`}>
            Laporan Evaluasi Krisis PR (PR Report)
          </h2>
          <p className={`text-sm mt-0.5 ${theme.textMuted}`}>
            Dokumentasi perkembangan krisis, analisis sentimen, tindakan komunikasi, dan pemulihan citra · Data Simulasi
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${theme.cardBg} ${theme.cardBorder} ${theme.textSecondary}`}
          >
            <Printer className="w-4 h-4" />
            Cetak Laporan
          </button>
          <button
            type="button"
            onClick={handleDownloadTxt}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 ${theme.accentBg} ${theme.accentHoverBg}`}
          >
            {downloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            {downloaded ? 'Laporan Terunduh' : 'Ekspor Ringkasan (.txt)'}
          </button>
        </div>
      </div>

      {/* Report Document Sheet */}
      <article className={`rounded-xl border p-6 sm:p-8 space-y-8 ${theme.cardBg} ${theme.cardBorder}`}>
        <header className={`pb-6 border-b ${theme.divider}`}>
          <div className={`text-xs font-semibold ${theme.accentText}`}>
            Dokumen Evaluasi Komunikasi Krisis · Data Simulasi
          </div>
          <h3 className={`text-2xl font-bold mt-1 ${theme.textPrimary}`}>
            Monitoring Respons Krisis Sentimen PR: Studi Kasus Ria Ricis (Isu Karhutla)
          </h3>
          <div className={`flex flex-wrap items-center gap-3 text-xs mt-3 ${theme.textMuted}`}>
            <span>Periode Pemantauan: 1 Jul – 5 Jul</span>
            <span aria-hidden="true">·</span>
            <span>Topik Utama: Kebakaran Hutan dan Lahan (Karhutla)</span>
            <span aria-hidden="true">·</span>
            <span className={crisisActive ? 'text-red-500 font-semibold' : 'text-emerald-600 font-semibold'}>
              Status: {crisisActive ? 'Siaga Krisis Aktif' : 'Terkendali'}
            </span>
          </div>
        </header>

        {/* Section 1: Ringkasan Perkembangan Krisis */}
        <section className="space-y-3">
          <h4 className={`text-base font-bold ${theme.textPrimary}`}>
            01. Ringkasan Perkembangan Krisis
          </h4>
          <p className={`text-sm leading-relaxed ${theme.textSecondary}`}>
            Dalam simulasi studi kasus ini, percakapan publik meningkat tajam antara 2–4 Juli menyusul isu sensitivitas konten di tengah situasi darurat Kebakaran Hutan dan Lahan (Karhutla). Volume sebutan pada kata kunci <strong>Ria Ricis</strong>, <strong>Karhutla</strong>, dan <strong>Public Response</strong> mengalami lonjakan signifikan dan memicu peringatan dini krisis karena sentimen negatif menyentuh angka {sentiment.negatif}%.
          </p>
        </section>

        {/* Section 2: Hasil Analisis Sentimen */}
        <section className="space-y-3">
          <h4 className={`text-base font-bold ${theme.textPrimary}`}>
            02. Hasil Analisis Sentimen
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className={`border-b ${theme.divider} ${theme.tableHeaderBg}`}>
                  <th className={`py-2.5 px-4 font-semibold ${theme.textPrimary}`}>Kategori Sentimen</th>
                  <th className={`py-2.5 px-4 font-semibold text-right ${theme.textPrimary}`}>Persentase Saat Ini</th>
                  <th className={`py-2.5 px-4 font-semibold text-right ${theme.textPrimary}`}>Baseline Krisis</th>
                  <th className={`py-2.5 px-4 font-semibold ${theme.textPrimary}`}>Karakteristik Opini Publik</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${theme.divider}`}>
                <tr>
                  <td className="py-3 px-4 font-semibold text-emerald-600">Positif</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums font-bold">
                    {sentiment.positif}%
                  </td>
                  <td className={`py-3 px-4 text-right font-mono tabular-nums ${theme.textMuted}`}>
                    {BASELINE_SENTIMENT.positif}%
                  </td>
                  <td className={`py-3 px-4 ${theme.textSecondary}`}>
                    Harapan klarifikasi terbuka & apresiasi inisiatif bantuan sosial
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-blue-600">Netral</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums font-bold">
                    {sentiment.netral}%
                  </td>
                  <td className={`py-3 px-4 text-right font-mono tabular-nums ${theme.textMuted}`}>
                    {BASELINE_SENTIMENT.netral}%
                  </td>
                  <td className={`py-3 px-4 ${theme.textSecondary}`}>
                    Pemberitaan faktual situasi Karhutla & rekap diskusi warganet
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-red-600">Negatif</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums font-bold">
                    {sentiment.negatif}%
                  </td>
                  <td className={`py-3 px-4 text-right font-mono tabular-nums ${theme.textMuted}`}>
                    {BASELINE_SENTIMENT.negatif}%
                  </td>
                  <td className={`py-3 px-4 ${theme.textSecondary}`}>
                    Kritik atas kurangnya kepekaan sosial dan tuntutan aksi empati nyata
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 3: Tindakan Komunikasi */}
        <section className="space-y-3">
          <h4 className={`text-base font-bold ${theme.textPrimary}`}>
            03. Tindakan Komunikasi & Aksi Empati
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {actions.map((act) => (
              <div
                key={act.id}
                className={`rounded-lg border p-4 ${theme.subSurfaceBg} ${theme.cardBorder}`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className={`font-semibold ${theme.accentText}`}>{act.category}</span>
                  <span
                    className={`font-semibold ${
                      act.completed ? 'text-emerald-600' : 'text-amber-600'
                    }`}
                  >
                    {act.completed ? 'Selesai' : 'Dalam Proses'}
                  </span>
                </div>
                <div className={`text-sm font-bold mt-1 ${theme.textPrimary}`}>{act.title}</div>
                <p className={`text-xs mt-1 ${theme.textMuted}`}>{act.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Evaluasi Pemulihan Citra */}
        <section className="space-y-3">
          <h4 className={`text-base font-bold ${theme.textPrimary}`}>
            04. Evaluasi Pemulihan Citra & Rekomendasi
          </h4>
          <div className={`rounded-lg border p-4 ${theme.subSurfaceBg} ${theme.cardBorder}`}>
            <p className={`text-sm leading-relaxed ${theme.textSecondary}`}>
              Penerapan strategi respons krisis berbasis empati—melalui penghentian sementara konten yang sensitif, publikasi klarifikasi bertajuk <em>“{clarification.headline}”</em>, serta penyaluran bantuan masker N95 bagi warga terdampak Karhutla—diproyeksikan mampu menurunkan sentimen negatif dari{' '}
              <strong className="font-mono tabular-nums">{BASELINE_SENTIMENT.negatif}%</strong> menjadi{' '}
              <strong className="font-mono tabular-nums">{RECOVERY_SENTIMENT.negatif}%</strong> dan meningkatkan sentimen positif hingga{' '}
              <strong className="font-mono tabular-nums">{RECOVERY_SENTIMENT.positif}%</strong>.
            </p>
          </div>
        </section>
      </article>
    </div>
  );
};
