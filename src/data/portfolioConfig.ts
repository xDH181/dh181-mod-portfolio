export type Language = 'vi' | 'en';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface ContactConfig {
  fullName: string;
  alias: string;
  roleCode: string;
  roleTitle: LocalizedText;
  roleTagline: LocalizedText;
  university: LocalizedText;
  major: LocalizedText;
  email: string;
  phone: string;
  githubUrl: string;
  portfolioUrl: string;
  location: LocalizedText;
}

export interface RoleFitBar {
  id: string;
  label: LocalizedText;
  score: 1 | 2 | 3 | 4 | 5;
  evidence: LocalizedText;
}

/**
 * SINGLE SOURCE OF TRUTH FOR PERSONAL & CONTACT INFORMATION
 * Thay đổi Email, SĐT, link GitHub và link Portfolio trực tiếp tại đây.
 */
export const PORTFOLIO_CONFIG: ContactConfig = {
  fullName: 'Lê Hải Đăng',
  alias: 'DH181',
  roleCode: 'P2 · PRODUCT',
  roleTitle: {
    vi: 'Game Product Intern',
    en: 'Game Product Intern',
  },
  roleTagline: {
    vi: 'Quyết định build gì, và vì sao — kiểm chứng bằng tư duy hệ thống & thực chiến modding.',
    en: 'Deciding what to build, and why — proven through systems thinking & hands-on game modding.',
  },
  university: {
    vi: 'Đại học Tôn Đức Thắng (TDTU)',
    en: 'Ton Duc Thang University (TDTU)',
  },
  major: {
    vi: 'Sinh viên năm cuối — Khoa học Máy tính',
    en: 'Final-Year Student — Computer Science',
  },
  email: 'haidangforworks@gmail.com',
  phone: '0779731932',
  githubUrl: 'https://github.com/xDH181',
  portfolioUrl: 'https://dh181-portfolio.vercel.app',
  location: {
    vi: 'TP. Hồ Chí Minh, Việt Nam',
    en: 'Ho Chi Minh City, Vietnam',
  },
};

/**
 * Ma trận trọng tâm khớp trực tiếp với JD P2 · PRODUCT (info/JD.png)
 */
export const JD_ROLE_FIT_BARS: RoleFitBar[] = [
  {
    id: 'math-logic',
    label: { vi: 'Toán & Logic', en: 'Math & Logic' },
    score: 5,
    evidence: {
      vi: 'Nền tảng KHMT, phân tích thuật toán, xác suất & giải xung đột ID slot hệ thống.',
      en: 'CS foundation, algorithm analysis, probability & systematic ID-slot conflict resolution.',
    },
  },
  {
    id: 'game-analysis',
    label: { vi: 'Phân tích Game', en: 'Game Analysis' },
    score: 5,
    evidence: {
      vi: 'Trải nghiệm sâu 11 thể loại game, bóc tách core loop, pacing & yếu tố giữ chân.',
      en: 'Cross-genre mastery across 11 genres; dissecting core loops, pacing & retention.',
    },
  },
  {
    id: 'economy-balance',
    label: { vi: 'Balance & Mechanics', en: 'Balance & Mechanics' },
    score: 4,
    evidence: {
      vi: 'Thiết kế hitbox, frame-data, FP/stamina risk-reward & bảng cân bằng bằng Excel.',
      en: 'Hitbox, frame-data, FP/stamina risk-reward tuning & Excel balance modeling.',
    },
  },
  {
    id: 'hands-on-build',
    label: { vi: 'Tự làm Mod & Scripting', en: 'Self-Driven Modding & Code' },
    score: 4,
    evidence: {
      vi: 'Chủ động reverse-engineer & build mod Elden Ring bằng Lua, Python, Java, Smithbox, DSA.',
      en: 'Self-initiated Elden Ring modding with Lua, Python, Java, Smithbox & DSAnimationStudio.',
    },
  },
];

export const MEDIA_PATHS = {
  heroDesktopVideo: '/media/hero-desktop.mp4',
  heroDesktopPoster: '/media/posters/hero-desktop.jpg',
  heroMobileVideo: '/media/hero-mobile.mp4',
  heroMobilePoster: '/media/posters/hero-mobile.jpg',
  prinnyHero: '/media/images/P0.png',
  prinnyLounge: '/media/images/P1.png',
  prinnyWave: '/media/images/P2.png',
  prinnySpinGif: '/media/images/G1.gif',
  prinnyCursorGif: '/media/images/mouse.gif',
  malevolentEmblem: '/media/images/Malevolent.png',
} as const;
