import React, { useMemo, useState } from 'react';
import { Flag, Plus, Search } from 'lucide-react';
import {
  DesignAlternative,
  KeywordTag,
  KeywordTrend,
  SentimentType,
  SocialComment,
  SocialPlatform,
} from '../../types/crisis';
import { ThemeConfig } from '../ThemeTokens';

interface MonitoringViewProps {
  designAlt: DesignAlternative;
  theme: ThemeConfig;
  keywords: KeywordTrend[];
  comments: SocialComment[];
  selectedKeyword: KeywordTag | 'Semua';
  onSelectKeyword: (kw: KeywordTag | 'Semua') => void;
  onAddComment: (comment: Omit<SocialComment, 'id' | 'timestamp' | 'engagement'>) => void;
  onToggleEscalate: (id: string) => void;
}

const PLATFORMS: SocialPlatform[] = ['Instagram', 'X (Twitter)', 'TikTok', 'YouTube'];
const KEYWORD_LIST: KeywordTag[] = ['Ria Ricis', 'Karhutla', 'Public Response', 'Bencana'];

export const MonitoringView: React.FC<MonitoringViewProps> = ({
  designAlt,
  theme,
  keywords,
  comments,
  selectedKeyword,
  onSelectKeyword,
  onAddComment,
  onToggleEscalate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sentimentFilter, setSentimentFilter] = useState<'semua' | SentimentType>('semua');
  const [showAddForm, setShowAddForm] = useState(false);

  const [newAuthor, setNewAuthor] = useState('');
  const [newPlatform, setNewPlatform] = useState<SocialPlatform>('X (Twitter)');
  const [newKeyword, setNewKeyword] = useState<KeywordTag>('Karhutla');
  const [newSentiment, setNewSentiment] = useState<SentimentType>('negatif');
  const [newContent, setNewContent] = useState('');

  const filteredComments = useMemo(() => {
    return comments.filter((c) => {
      const matchKeyword = selectedKeyword === 'Semua' || c.keyword === selectedKeyword;
      const matchSentiment = sentimentFilter === 'semua' || c.sentiment === sentimentFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        c.content.toLowerCase().includes(q) ||
        c.author.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.keyword.toLowerCase().includes(q);
      return matchKeyword && matchSentiment && matchQuery;
    });
  }, [comments, selectedKeyword, sentimentFilter, searchQuery]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;
    const authorName = newAuthor.trim() || 'Warganet Simulasi';
    const handle = '@' + authorName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14);
    onAddComment({
      author: authorName,
      handle: handle || '@simulasi',
      platform: newPlatform,
      keyword: newKeyword,
      sentiment: newSentiment,
      content: newContent.trim(),
    });
    setNewAuthor('');
    setNewContent('');
    setShowAddForm(false);
  };

  const sentimentColor = (s: SentimentType) => {
    if (s === 'positif') return theme.isDark ? 'text-emerald-400' : 'text-emerald-700';
    if (s === 'negatif') return theme.isDark ? 'text-red-400' : 'text-red-700';
    return theme.isDark ? 'text-blue-400' : 'text-blue-700';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-xl font-bold tracking-tight ${theme.textPrimary}`}>
            Keyword Monitoring & Aliran Komentar Simulasi
          </h2>
          <p className={`text-sm mt-0.5 ${theme.textMuted}`}>
            Pantau kata kunci Ria Ricis, Karhutla, Public Response, dan Bencana · Contoh komentar fiktif (Data Simulasi, bukan media sosial aktual)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 ${theme.accentBg} ${theme.accentHoverBg}`}
        >
          <Plus className="w-4 h-4" />
          {showAddForm ? 'Tutup Form Simulasi' : 'Simulasi Komentar Baru'}
        </button>
      </div>

      {/* Category Distribution Summary in Feed */}
      <div className={`rounded-xl border px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs ${theme.cardBg} ${theme.cardBorder}`}>
        <span className={theme.textMuted}>
          Total komentar simulasi ditampilkan:{' '}
          <strong className={`font-mono tabular-nums ${theme.textPrimary}`}>{filteredComments.length}</strong> dari {comments.length} sampel
        </span>
        <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums">
          <span className="text-emerald-600 font-semibold">
            Positif: {filteredComments.filter((c) => c.sentiment === 'positif').length}
          </span>
          <span className="text-blue-600 font-semibold">
            Netral: {filteredComments.filter((c) => c.sentiment === 'netral').length}
          </span>
          <span className="text-red-600 font-semibold">
            Negatif: {filteredComments.filter((c) => c.sentiment === 'negatif').length}
          </span>
        </div>
      </div>

      {/* Keyword Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {keywords.map((kw) => {
          const isSelected = selectedKeyword === kw.keyword;
          return (
            <button
              key={kw.keyword}
              type="button"
              onClick={() => onSelectKeyword(isSelected ? 'Semua' : kw.keyword)}
              className={`rounded-xl border p-4 text-left transition-colors ${
                isSelected
                  ? `${theme.accentSoftBg} ${theme.accentBorder}`
                  : `${theme.cardBg} ${theme.cardBorder}`
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-sm font-bold ${theme.textPrimary}`}>{kw.keyword}</span>
                {kw.isCrisisTopic && (
                  <span
                    className={`text-[11px] font-semibold ${
                      theme.isDark ? 'text-red-400' : 'text-red-600'
                    }`}
                  >
                    Krisis
                  </span>
                )}
              </div>
              <div className="flex items-baseline justify-between mt-3 font-mono tabular-nums">
                <span className={`text-xl font-bold ${theme.textPrimary}`}>
                  {kw.mentions.toLocaleString('id-ID')}
                </span>
                <span className={`text-xs font-semibold ${theme.isDark ? 'text-red-400' : 'text-red-600'}`}>
                  {kw.changePct}
                </span>
              </div>
              <div className={`text-xs mt-1 ${theme.textMuted}`}>
                Sentimen dominan: {kw.dominantSentiment}
              </div>
            </button>
          );
        })}
      </div>

      {/* Add Simulated Comment Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreate}
          className={`rounded-xl border p-5 space-y-4 ${theme.cardBg} ${theme.cardBorder}`}
        >
          <div className="flex items-center justify-between">
            <h3 className={`text-sm font-bold ${theme.textPrimary}`}>
              Tambahkan Postingan / Komentar Simulasi
            </h3>
            <span className={`text-xs ${theme.textMuted}`}>Konten fiktif untuk demonstrasi</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="Nama akun (opsional)"
              value={newAuthor}
              onChange={(e) => setNewAuthor(e.target.value)}
              className={`px-3 py-2 rounded-lg border text-sm ${theme.inputBg} ${theme.inputBorder} ${theme.textPrimary}`}
            />
            <select
              value={newPlatform}
              onChange={(e) => setNewPlatform(e.target.value as SocialPlatform)}
              className={`px-3 py-2 rounded-lg border text-sm ${theme.inputBg} ${theme.inputBorder} ${theme.textPrimary}`}
            >
              {PLATFORMS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <select
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value as KeywordTag)}
              className={`px-3 py-2 rounded-lg border text-sm ${theme.inputBg} ${theme.inputBorder} ${theme.textPrimary}`}
            >
              {KEYWORD_LIST.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
            <select
              value={newSentiment}
              onChange={(e) => setNewSentiment(e.target.value as SentimentType)}
              className={`px-3 py-2 rounded-lg border text-sm ${theme.inputBg} ${theme.inputBorder} ${theme.textPrimary}`}
            >
              <option value="negatif">Negatif</option>
              <option value="netral">Netral</option>
              <option value="positif">Positif</option>
            </select>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              required
              placeholder="Tulis isi komentar simulasi terkait isu Karhutla..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              className={`flex-1 px-3 py-2 rounded-lg border text-sm ${theme.inputBg} ${theme.inputBorder} ${theme.textPrimary}`}
            />
            <button
              type="submit"
              className={`px-4 py-2 rounded-lg text-xs font-semibold text-white whitespace-nowrap shrink-0 ${theme.accentBg} ${theme.accentHoverBg}`}
            >
              Tambahkan ke Feed
            </button>
          </div>
        </form>
      )}

      {/* Filter & Search Bar */}
      <div className={`rounded-xl border p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${theme.cardBg} ${theme.cardBorder}`}>
        <div className="relative flex-1 max-w-md">
          <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${theme.textMuted}`} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari isi komentar, akun, atau kata kunci..."
            className={`w-full pl-9 pr-3 py-2 rounded-lg border text-sm ${theme.inputBg} ${theme.inputBorder} ${theme.textPrimary}`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
            {(['Semua', ...KEYWORD_LIST] as Array<'Semua' | KeywordTag>).map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => onSelectKeyword(kw)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedKeyword === kw
                    ? `${theme.accentBg} text-white`
                    : `${theme.textMuted} hover:${theme.textPrimary}`
                }`}
              >
                {kw}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
            {(['semua', 'positif', 'netral', 'negatif'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSentimentFilter(s)}
                className={`px-2.5 py-1 rounded text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                  sentimentFilter === s
                    ? designAlt === 'dark'
                      ? 'bg-slate-700 text-white'
                      : 'bg-slate-900 text-white'
                    : `${theme.textMuted}`
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className={`rounded-xl border divide-y ${theme.cardBg} ${theme.cardBorder} ${theme.divider}`}>
        {filteredComments.length === 0 ? (
          <div className="p-10 text-center">
            <p className={`text-sm font-medium ${theme.textPrimary}`}>
              Tidak ada komentar simulasi yang sesuai dengan filter.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectKeyword('Semua');
                setSentimentFilter('semua');
                setSearchQuery('');
              }}
              className={`mt-3 px-4 py-2 rounded-lg text-xs font-semibold text-white ${theme.accentBg}`}
            >
              Reset Filter
            </button>
          </div>
        ) : (
          filteredComments.map((item) => (
            <div key={item.id} className={`p-4 sm:p-5 transition-colors ${theme.rowHoverBg}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className={`font-bold text-sm ${theme.textPrimary}`}>{item.author}</span>
                  <span className={theme.textMuted}>{item.handle}</span>
                  <span className={theme.textMuted} aria-hidden="true">·</span>
                  <span className={`font-medium ${theme.textSecondary}`}>{item.platform}</span>
                  <span className={theme.textMuted} aria-hidden="true">·</span>
                  <span className={`font-medium ${theme.accentText}`}>{item.keyword}</span>
                  <span className={theme.textMuted} aria-hidden="true">·</span>
                  <span className={theme.textMuted}>{item.timestamp}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-xs font-semibold uppercase tracking-wide ${sentimentColor(item.sentiment)}`}>
                    {item.sentiment}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleEscalate(item.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      item.escalated
                        ? 'bg-red-600 text-white border-red-600'
                        : `${theme.inputBorder} ${theme.textMuted}`
                    }`}
                  >
                    <Flag className="w-3 h-3" />
                    {item.escalated ? 'Dieskalasi' : 'Eskalasi'}
                  </button>
                </div>
              </div>

              <p className={`text-sm mt-2 leading-relaxed ${theme.textSecondary}`}>
                “{item.content}”
              </p>
              <div className={`text-xs mt-2 font-mono tabular-nums ${theme.textMuted}`}>
                {item.engagement} · Data Simulasi
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
