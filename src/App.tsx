import { useEffect, useMemo, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { THEME_CONFIGS } from './components/ThemeTokens';
import { TopBar } from './components/TopBar';
import { CrisisResponseView } from './components/views/CrisisResponseView';
import { DashboardView } from './components/views/DashboardView';
import { EvaluationView } from './components/views/EvaluationView';
import { MonitoringView } from './components/views/MonitoringView';
import { ReportView } from './components/views/ReportView';
import { SentimentAnalysisView } from './components/views/SentimentAnalysisView';
import { SettingsView } from './components/views/SettingsView';
import {
  BASELINE_SENTIMENT,
  INITIAL_CLARIFICATION,
  INITIAL_COMMENTS,
  INITIAL_CRISIS_ACTIONS,
  INITIAL_KEYWORDS,
  INITIAL_SETTINGS,
  INITIAL_TREND_DATA,
  RECOVERY_SENTIMENT,
} from './data/simulationData';
import {
  ClarificationDraft,
  CrisisActionItem,
  DesignAlternative,
  KeywordTag,
  KeywordTrend,
  NavSection,
  SentimentBreakdown,
  SimulationSettings,
  SocialComment,
  TrendPoint,
} from './types/crisis';

export default function App() {
  const [designAlt, setDesignAlt] = useState<DesignAlternative>('clean');
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [sentiment, setSentiment] = useState<SentimentBreakdown>(BASELINE_SENTIMENT);
  const [trendData, setTrendData] = useState<TrendPoint[]>(INITIAL_TREND_DATA);
  const [keywords, setKeywords] = useState<KeywordTrend[]>(INITIAL_KEYWORDS);
  const [comments, setComments] = useState<SocialComment[]>(INITIAL_COMMENTS);
  const [selectedKeyword, setSelectedKeyword] = useState<KeywordTag | 'Semua'>('Semua');
  const [actions, setActions] = useState<CrisisActionItem[]>(INITIAL_CRISIS_ACTIONS);
  const [clarification, setClarification] = useState<ClarificationDraft>(INITIAL_CLARIFICATION);
  const [crisisTeamActive, setCrisisTeamActive] = useState(true);
  const [settings, setSettings] = useState<SimulationSettings>(INITIAL_SETTINGS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const theme = THEME_CONFIGS[designAlt];

  useEffect(() => {
    const root = document.documentElement;
    if (designAlt === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [designAlt]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Crisis Alert is active when negative sentiment reaches/exceeds threshold OR trending crisis is active
  const crisisActive =
    sentiment.negatif >= settings.negativeThreshold || settings.isTrendingCrisis;

  const crisisReason = useMemo(() => {
    if (sentiment.negatif >= settings.negativeThreshold && settings.isTrendingCrisis) {
      return `Sentimen negatif mencapai ${sentiment.negatif}% dan isu Karhutla berstatus trending topic krisis.`;
    }
    if (sentiment.negatif >= settings.negativeThreshold) {
      return `Sentimen negatif mencapai ${sentiment.negatif}% (ambang batas ${settings.negativeThreshold}%).`;
    }
    if (settings.isTrendingCrisis) {
      return 'Isu ditandai sebagai trending topic krisis yang memerlukan pantauan intensif.';
    }
    return 'Situasi sentimen berada dalam kendali.';
  }, [sentiment.negatif, settings.negativeThreshold, settings.isTrendingCrisis]);

  const handleSelectKeywordFromDashboard = (kw: KeywordTag) => {
    setSelectedKeyword(kw);
    setActiveSection('monitoring');
  };

  const handleAddComment = (
    payload: Omit<SocialComment, 'id' | 'timestamp' | 'engagement'>
  ) => {
    const created: SocialComment = {
      ...payload,
      id: `c-${Date.now()}`,
      timestamp: 'Baru saja',
      engagement: '1 suka',
    };
    setComments((prev) => [created, ...prev]);
    setKeywords((prev) =>
      prev.map((k) =>
        k.keyword === payload.keyword ? { ...k, mentions: k.mentions + 1 } : k
      )
    );
    showToast(`Komentar simulasi (${payload.keyword}) ditambahkan ke feed monitoring.`);
  };

  const handleToggleEscalate = (id: string) => {
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, escalated: !c.escalated } : c))
    );
  };

  const handleToggleAction = (id: string) => {
    setActions((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              completed: !a.completed,
              updatedAt: !a.completed ? 'Selesai (Simulasi)' : 'Dalam proses',
            }
          : a
      )
    );
  };

  const handlePublishClarification = () => {
    const nowLabel = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setClarification((prev) => ({
      ...prev,
      published: true,
      publishedAt: `Hari ini · ${nowLabel}`,
    }));
    setActions((prev) =>
      prev.map((a) =>
        a.category === 'Klarifikasi' || a.category === 'Publikasi Bantuan'
          ? { ...a, completed: true, updatedAt: `Dipublikasikan ${nowLabel}` }
          : a
      )
    );
    showToast('Klarifikasi resmi & rencana publikasi bantuan berhasil disimulasikan.');
  };

  const handleApplyScenario = (scenario: 'baseline' | 'recovery') => {
    if (scenario === 'baseline') {
      setSentiment(BASELINE_SENTIMENT);
      setTrendData(INITIAL_TREND_DATA);
      setSettings((prev) => ({
        ...prev,
        activeScenario: 'baseline',
        isTrendingCrisis: true,
      }));
      showToast('Data simulasi dikembalikan ke kondisi krisis awal (25% Positif, 15% Netral, 60% Negatif).');
    } else {
      setSentiment(RECOVERY_SENTIMENT);
      setTrendData([
        ...INITIAL_TREND_DATA.slice(0, 4),
        { date: '5 Jul', negatif: 20, positif: 52, netral: 28, mentions: 3120 },
      ]);
      setSettings((prev) => ({
        ...prev,
        activeScenario: 'recovery',
        isTrendingCrisis: false,
      }));
      showToast('Simulasi dampak pemulihan pasca-aksi PR diterapkan ke dashboard.');
    }
  };

  const handleUpdateSentimentFromSettings = (next: SentimentBreakdown) => {
    setSentiment(next);
    setTrendData((prev) => [
      ...prev.slice(0, 4),
      {
        ...prev[4],
        negatif: next.negatif,
        positif: next.positif,
        netral: next.netral,
      },
    ]);
  };

  return (
    <div className={`min-h-screen flex ${theme.pageBg} ${theme.textPrimary} transition-colors duration-200`}>
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        theme={theme}
        designAlt={designAlt}
        crisisActive={crisisActive}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          activeSection={activeSection}
          designAlt={designAlt}
          onSelectDesign={setDesignAlt}
          theme={theme}
          crisisActive={crisisActive}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          onGoToCrisis={() => setActiveSection('response')}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {activeSection === 'dashboard' && (
            <DashboardView
              designAlt={designAlt}
              theme={theme}
              sentiment={sentiment}
              trendData={trendData}
              keywords={keywords}
              comments={comments}
              actions={actions}
              crisisActive={crisisActive}
              crisisReason={crisisReason}
              onNavigate={setActiveSection}
              onSelectKeyword={handleSelectKeywordFromDashboard}
            />
          )}

          {activeSection === 'monitoring' && (
            <MonitoringView
              designAlt={designAlt}
              theme={theme}
              keywords={keywords}
              comments={comments}
              selectedKeyword={selectedKeyword}
              onSelectKeyword={setSelectedKeyword}
              onAddComment={handleAddComment}
              onToggleEscalate={handleToggleEscalate}
            />
          )}

          {activeSection === 'sentiment' && (
            <SentimentAnalysisView
              designAlt={designAlt}
              theme={theme}
              sentiment={sentiment}
              trendData={trendData}
              comments={comments}
            />
          )}

          {activeSection === 'response' && (
            <CrisisResponseView
              designAlt={designAlt}
              theme={theme}
              crisisTeamActive={crisisTeamActive}
              onToggleCrisisTeam={() => {
                setCrisisTeamActive((prev) => !prev);
                showToast(
                  !crisisTeamActive
                    ? 'Tim Krisis Humas diaktifkan.'
                    : 'Mode siaga Tim Krisis dinonaktifkan.'
                );
              }}
              actions={actions}
              onToggleAction={handleToggleAction}
              clarification={clarification}
              onUpdateClarification={setClarification}
              onPublishClarification={handlePublishClarification}
              onApplyRecoverySimulation={() => handleApplyScenario('recovery')}
              onNavigate={setActiveSection}
            />
          )}

          {activeSection === 'evaluation' && (
            <EvaluationView
              designAlt={designAlt}
              theme={theme}
              currentSentiment={sentiment}
              actions={actions}
              clarification={clarification}
              onApplyScenario={handleApplyScenario}
              onNavigate={setActiveSection}
            />
          )}

          {activeSection === 'report' && (
            <ReportView
              designAlt={designAlt}
              theme={theme}
              sentiment={sentiment}
              keywords={keywords}
              actions={actions}
              clarification={clarification}
              crisisActive={crisisActive}
            />
          )}

          {activeSection === 'settings' && (
            <SettingsView
              designAlt={designAlt}
              onSelectDesign={setDesignAlt}
              theme={theme}
              settings={settings}
              onUpdateSettings={setSettings}
              sentiment={sentiment}
              onUpdateSentiment={handleUpdateSentimentFromSettings}
              crisisActive={crisisActive}
            />
          )}
        </main>

        <footer className={`px-6 py-4 border-t text-xs flex flex-col sm:flex-row items-center justify-between gap-2 ${theme.divider} ${theme.textMuted}`}>
          <span>PR Crisis Monitor · Studi Kasus Ria Ricis (Isu Karhutla)</span>
          <span>Seluruh angka dan komentar adalah Data Simulasi</span>
        </footer>
      </div>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 max-w-sm px-4 py-3 rounded-xl border text-xs font-medium shadow-lg ${
            designAlt === 'dark'
              ? 'bg-[#0F172A] border-slate-700 text-slate-100'
              : 'bg-slate-900 border-slate-800 text-white'
          }`}
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
