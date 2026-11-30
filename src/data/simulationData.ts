import {
  ClarificationDraft,
  CrisisActionItem,
  KeywordTrend,
  SentimentBreakdown,
  SimulationSettings,
  SocialComment,
  TrendPoint,
} from '../types/crisis';

export const BASELINE_SENTIMENT: SentimentBreakdown = {
  positif: 25,
  netral: 15,
  negatif: 60,
};

export const ESCALATION_SENTIMENT: SentimentBreakdown = {
  positif: 15,
  netral: 15,
  negatif: 70,
};

export const RECOVERY_SENTIMENT: SentimentBreakdown = {
  positif: 52,
  netral: 28,
  negatif: 20,
};

export const INITIAL_TREND_DATA: TrendPoint[] = [
  { date: '1 Jul', negatif: 38, positif: 42, netral: 20, mentions: 1420 },
  { date: '2 Jul', negatif: 55, positif: 28, netral: 17, mentions: 3180 },
  { date: '3 Jul', negatif: 72, positif: 16, netral: 12, mentions: 6840 },
  { date: '4 Jul', negatif: 66, positif: 21, netral: 13, mentions: 5490 },
  { date: '5 Jul', negatif: 60, positif: 25, netral: 15, mentions: 4720 },
];

export const INITIAL_KEYWORDS: KeywordTrend[] = [
  {
    keyword: 'Ria Ricis',
    mentions: 9420,
    changePct: '+184%',
    dominantSentiment: 'negatif',
    isCrisisTopic: true,
  },
  {
    keyword: 'Karhutla',
    mentions: 7850,
    changePct: '+240%',
    dominantSentiment: 'negatif',
    isCrisisTopic: true,
  },
  {
    keyword: 'Public Response',
    mentions: 4310,
    changePct: '+118%',
    dominantSentiment: 'negatif',
    isCrisisTopic: false,
  },
  {
    keyword: 'Bencana',
    mentions: 3960,
    changePct: '+96%',
    dominantSentiment: 'netral',
    isCrisisTopic: true,
  },
];

export const INITIAL_COMMENTS: SocialComment[] = [
  {
    id: 'c-1',
    author: 'Raka Pratama',
    handle: '@rakapratama_id',
    platform: 'X (Twitter)',
    keyword: 'Karhutla',
    sentiment: 'negatif',
    content:
      'Di tengah kabut asap Karhutla yang makin parah, publik berharap figur publik lebih peka sebelum mengunggah konten hiburan tanpa empati ke warga terdampak.',
    timestamp: '5 Jul · 14:22',
    engagement: '1.840 suka',
  },
  {
    id: 'c-2',
    author: 'Nadia Kusuma',
    handle: '@nadiakusuma',
    platform: 'Instagram',
    keyword: 'Ria Ricis',
    sentiment: 'negatif',
    content:
      'Sayang banget timing-nya kurang pas. Masyarakat di wilayah terdampak bencana lagi butuh dukungan dan perhatian serius soal kualitas udara.',
    timestamp: '5 Jul · 13:50',
    engagement: '920 suka',
  },
  {
    id: 'c-3',
    author: 'Dimas Wijaya',
    handle: '@dimasw_media',
    platform: 'TikTok',
    keyword: 'Public Response',
    sentiment: 'negatif',
    content:
      'Respons warganet makin kritis karena belum ada pernyataan resmi atau langkah empati nyata terkait isu Karhutla yang sedang ramai dibahas.',
    timestamp: '5 Jul · 12:15',
    engagement: '2.410 suka',
  },
  {
    id: 'c-4',
    author: 'Siti Aminah',
    handle: '@sitiaminah.news',
    platform: 'YouTube',
    keyword: 'Ria Ricis',
    sentiment: 'positif',
    content:
      'Kalau tim manajemen segera merespons dengan klarifikasi terbuka dan turun langsung menyalurkan bantuan masker N95, publik pasti menghargai itikad baiknya.',
    timestamp: '5 Jul · 11:40',
    engagement: '540 suka',
  },
  {
    id: 'c-5',
    author: 'Fajar Nugroho',
    handle: '@fajarnugroho',
    platform: 'X (Twitter)',
    keyword: 'Bencana',
    sentiment: 'netral',
    content:
      'Update pantauan titik panas Karhutla hari ini meningkat di tiga provinsi. Sejumlah figur publik mulai diminta ikut menggalang solidaritas udara bersih.',
    timestamp: '5 Jul · 10:35',
    engagement: '312 suka',
  },
  {
    id: 'c-6',
    author: 'Aulia Putri',
    handle: '@auliaputri.official',
    platform: 'Instagram',
    keyword: 'Ria Ricis',
    sentiment: 'positif',
    content:
      'Tetap tunggu penjelasan resmi dari pihak terkait dulu sebelum menghakimi. Semoga segera ada aksi nyata untuk saudara kita yang terdampak asap.',
    timestamp: '5 Jul · 09:48',
    engagement: '685 suka',
  },
  {
    id: 'c-7',
    author: 'Bima Santoso',
    handle: '@bimasantoso88',
    platform: 'TikTok',
    keyword: 'Karhutla',
    sentiment: 'negatif',
    content:
      'Krisis komunikasi ini bisa membesar kalau cuma diam. Warganet butuh pengakuan tulus dan aksi bantuan konkret di lapangan.',
    timestamp: '4 Jul · 21:10',
    engagement: '1.290 suka',
  },
  {
    id: 'c-8',
    author: 'Larasati Dewi',
    handle: '@larasdewi',
    platform: 'YouTube',
    keyword: 'Public Response',
    sentiment: 'netral',
    content:
      'Menarik melihat bagaimana dinamika opini publik berubah cepat di media sosial saat isu lingkungan bertemu dengan aktivitas kreator digital.',
    timestamp: '4 Jul · 19:25',
    engagement: '215 suka',
  },
  {
    id: 'c-9',
    author: 'Hendra Gunawan',
    handle: '@hendragunawan',
    platform: 'X (Twitter)',
    keyword: 'Karhutla',
    sentiment: 'negatif',
    content:
      'Sekolah di daerah terdampak Karhutla mulai diliburkan. Tolong hentikan dulu konten yang terkesan abai terhadap situasi darurat asap ini.',
    timestamp: '4 Jul · 17:04',
    engagement: '3.120 suka',
  },
  {
    id: 'c-10',
    author: 'Tari Wulandari',
    handle: '@tariwulandari',
    platform: 'Instagram',
    keyword: 'Bencana',
    sentiment: 'positif',
    content:
      'Senang melihat komunitas penggemar ikut berinisiatif membuka donasi logistik kesehatan untuk korban bencana kabut asap.',
    timestamp: '4 Jul · 15:30',
    engagement: '480 suka',
  },
  {
    id: 'c-11',
    author: 'Reza Mahendra',
    handle: '@rezamahendra',
    platform: 'TikTok',
    keyword: 'Ria Ricis',
    sentiment: 'negatif',
    content:
      'Kolom komentar penuh kritik karena narasi klarifikasi dinilai terlambat muncul saat tagar Karhutla sudah trending nasional.',
    timestamp: '3 Jul · 20:45',
    engagement: '4.050 suka',
  },
  {
    id: 'c-12',
    author: 'Melati Sari',
    handle: '@melatisari_',
    platform: 'X (Twitter)',
    keyword: 'Public Response',
    sentiment: 'netral',
    content:
      'Rekap percakapan publik hari ini masih didominasi tuntutan transparansi dan kepedulian sosial terhadap dampak kebakaran hutan.',
    timestamp: '3 Jul · 16:12',
    engagement: '198 suka',
  },
];

export const INITIAL_CRISIS_ACTIONS: CrisisActionItem[] = [
  {
    id: 'act-1',
    category: 'Aktivasi Tim',
    title: 'Aktivasi Tim Krisis Humas & Pemantauan 24 Jam',
    description:
      'Membentuk gugus tugas respons cepat antara manajer talenta, tim legal, dan analis media sosial untuk memantau lonjakan sentimen.',
    assignee: 'Koordinator PR Krisis',
    completed: true,
    updatedAt: '5 Jul · 08:30',
  },
  {
    id: 'act-2',
    category: 'Klarifikasi',
    title: 'Penyusunan & Validasi Pernyataan Klarifikasi Resmi',
    description:
      'Menyusun permohonan maaf yang tulus, mengakui kekurangpekaan momentum, serta menegaskan komitmen terhadap isu lingkungan dan keselamatan warga.',
    assignee: 'Divisi Komunikasi Strategis',
    completed: false,
    updatedAt: 'Menunggu persetujuan',
  },
  {
    id: 'act-3',
    category: 'Aksi Empati',
    title: 'Program Empati Bencana Karhutla & Distribusi Masker N95',
    description:
      'Mengirimkan 5.000 paket masker N95, air mineral, dan dukungan posko udara bersih bersama mitra kemanusiaan di wilayah terdampak.',
    assignee: 'Tim CSR & Kemitraan',
    completed: false,
    updatedAt: 'Dalam persiapan logistik',
  },
  {
    id: 'act-4',
    category: 'Publikasi Bantuan',
    title: 'Publikasi Laporan Bantuan & Kolaborasi Edukasi Lingkungan',
    description:
      'Mempublikasikan dokumentasi penyaluran bantuan secara transparan tanpa glorifikasi berlebihan serta mengajak komunitas berdonasi.',
    assignee: 'Tim Digital & Media Relations',
    completed: false,
    updatedAt: 'Terjadwal pasca-klarifikasi',
  },
];

export const INITIAL_CLARIFICATION: ClarificationDraft = {
  tone: 'Empatik & Transparan',
  headline: 'Pernyataan Resmi & Dukungan Kemanusiaan untuk Warga Terdampak Karhutla',
  body:
    'Dengan kerendahan hati, kami menyampaikan permohonan maaf atas unggahan sebelumnya yang dinilai kurang peka terhadap situasi darurat Kebakaran Hutan dan Lahan (Karhutla). Kami sepenuhnya memahami keprihatinan masyarakat. Sebagai langkah nyata, kami menghentikan sementara konten hiburan terkait dan mengalihkan fokus penuh pada penyaluran bantuan masker N95 serta dukungan posko kesehatan bagi warga terdampak bersama lembaga kemanusiaan setempat.',
  published: false,
};

export const CLARIFICATION_TEMPLATES: Record<
  ClarificationDraft['tone'],
  { headline: string; body: string }
> = {
  'Empatik & Transparan': {
    headline: 'Pernyataan Resmi & Dukungan Kemanusiaan untuk Warga Terdampak Karhutla',
    body:
      'Dengan kerendahan hati, kami menyampaikan permohonan maaf atas unggahan sebelumnya yang dinilai kurang peka terhadap situasi darurat Kebakaran Hutan dan Lahan (Karhutla). Kami sepenuhnya memahami keprihatinan masyarakat. Sebagai langkah nyata, kami menghentikan sementara konten hiburan terkait dan mengalihkan fokus penuh pada penyaluran bantuan masker N95 serta dukungan posko kesehatan bagi warga terdampak bersama lembaga kemanusiaan setempat.',
  },
  Informatif: {
    headline: 'Klarifikasi Resmi Manajemen & Penjadwalan Ulang Publikasi Konten',
    body:
      'Kami telah menerima seluruh masukan publik terkait unggahan yang bertepatan dengan situasi bencana Karhutla. Manajemen telah menarik materi konten yang menimbulkan ketidaknyamanan, melakukan evaluasi internal, serta memulai program bantuan logistik kesehatan yang laporan penyalurannya dapat dipantau secara terbuka oleh publik.',
  },
  Kolaboratif: {
    headline: 'Ajakan Solidaritas Udara Bersih & Aksi Bersama Penanganan Dampak Karhutla',
    body:
      'Terima kasih atas kritik membangun dari masyarakat dan pemerhati lingkungan. Kami menyadari pentingnya empati dalam setiap ruang publik. Mulai hari ini, kami berkolaborasi dengan relawan lokal untuk menyalurkan alat pelindung pernapasan dan membuka kanal donasi terbuka guna meringankan beban warga di daerah terdampak asap.',
  },
};

export const INITIAL_SETTINGS: SimulationSettings = {
  negativeThreshold: 60,
  isTrendingCrisis: true,
  autoEscalateNegative: true,
  emailDigest: true,
  activeScenario: 'baseline',
};

export const PLATFORM_STATS = [
  { platform: 'TikTok', share: 38, negativeRatio: 64, volume: 8120 },
  { platform: 'X (Twitter)', share: 29, negativeRatio: 68, volume: 6190 },
  { platform: 'Instagram', share: 22, negativeRatio: 51, volume: 4690 },
  { platform: 'YouTube', share: 11, negativeRatio: 44, volume: 2345 },
];
