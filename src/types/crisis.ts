export type DesignAlternative = 'clean' | 'dark' | 'modern';

export type NavSection =
  | 'dashboard'
  | 'monitoring'
  | 'sentiment'
  | 'response'
  | 'evaluation'
  | 'report'
  | 'settings';

export type SentimentType = 'positif' | 'netral' | 'negatif';

export type SocialPlatform = 'Instagram' | 'X (Twitter)' | 'TikTok' | 'YouTube';

export type KeywordTag = 'Ria Ricis' | 'Karhutla' | 'Public Response' | 'Bencana';

export interface SentimentBreakdown {
  positif: number;
  netral: number;
  negatif: number;
}

export interface TrendPoint {
  date: string;
  negatif: number;
  positif: number;
  netral: number;
  mentions: number;
}

export interface KeywordTrend {
  keyword: KeywordTag;
  mentions: number;
  changePct: string;
  dominantSentiment: SentimentType;
  isCrisisTopic: boolean;
}

export interface SocialComment {
  id: string;
  author: string;
  handle: string;
  platform: SocialPlatform;
  keyword: KeywordTag;
  sentiment: SentimentType;
  content: string;
  timestamp: string;
  engagement: string;
  escalated?: boolean;
}

export interface CrisisActionItem {
  id: string;
  category: 'Aktivasi Tim' | 'Klarifikasi' | 'Aksi Empati' | 'Publikasi Bantuan';
  title: string;
  description: string;
  assignee: string;
  completed: boolean;
  updatedAt: string;
}

export interface ClarificationDraft {
  tone: 'Empatik & Transparan' | 'Informatif' | 'Kolaboratif';
  headline: string;
  body: string;
  published: boolean;
  publishedAt?: string;
}

export interface SimulationSettings {
  negativeThreshold: number;
  isTrendingCrisis: boolean;
  autoEscalateNegative: boolean;
  emailDigest: boolean;
  activeScenario: 'baseline' | 'escalation' | 'recovery' | 'custom';
}
