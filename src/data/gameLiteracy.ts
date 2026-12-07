import type { LocalizedText } from './portfolioConfig';

export interface GameGenreEntry {
  id: string;
  genre: LocalizedText;
  games: string[];
  accentVar: '--card-sky' | '--card-sun' | '--card-crimson' | '--card-lavender';
  productLens: LocalizedText;
  designTag: LocalizedText;
}

export interface SkillGroup {
  id: string;
  label: LocalizedText;
  items: LocalizedText[];
}

export interface ToolItem {
  name: string;
  category: 'product' | 'modding' | 'creative' | 'ai';
  note: LocalizedText;
}

export interface LanguageSkill {
  name: string;
  usage: LocalizedText;
}

export const GAME_LITERACY_GENRES: GameGenreEntry[] = [
  {
    id: 'action-rpg',
    genre: { vi: 'Action RPG', en: 'Action RPG' },
    games: ['Elden Ring', 'Dark Souls 1', 'Monster Hunter series'],
    accentVar: '--card-crimson',
    designTag: { vi: 'Risk–Reward & Telegraphing', en: 'Risk–Reward & Telegraphing' },
    productLens: {
      vi: 'Sức hấp dẫn nằm ở tính công bằng của animation commitment: đọc đòn đối thủ, quản lý stamina và phần thưởng lớn khi căn đúng cửa sổ phản công.',
      en: 'Mastery hinges on animation commitment: readable boss telegraphs, stamina budgeting, and high payoff for disciplined punish windows.',
    },
  },
  {
    id: 'jrpg',
    genre: { vi: 'JRPG', en: 'JRPG' },
    games: ['Persona 4 Golden', 'Disgaea series', 'Fire Emblem: Three Houses'],
    accentVar: '--card-lavender',
    designTag: { vi: 'Meta Loop & Progression Math', en: 'Meta Loop & Progression Math' },
    productLens: {
      vi: 'Persona gắn kết lịch sinh hoạt với sức mạnh chiến đấu; Disgaea đẩy giới hạn số học (item world, damage scaling) thành sân chơi tối ưu hóa cực sâu.',
      en: 'Persona fuses daily time-budgeting into combat power, while Disgaea turns exponential progression math into an endlessly replayable sandbox.',
    },
  },
  {
    id: 'deck-build',
    genre: { vi: 'Collect / Deck Build', en: 'Collect / Deck Build' },
    games: ['Yu-Gi-Oh! Master Duel', 'Pokémon TCG'],
    accentVar: '--card-sun',
    designTag: { vi: 'Xác suất & Meta Economy', en: 'Probability & Meta Economy' },
    productLens: {
      vi: 'Bài toán xác suất rút bài (hypergeometric), tỷ lệ consistency vs brick, và cách power-creep / banlist định hình lại meta và kinh tế mở gói.',
      en: 'Hypergeometric draw odds, consistency-vs-ceiling trade-offs, and how banlists reshape both competitive meta and pack economy.',
    },
  },
  {
    id: 'looter-shooter',
    genre: { vi: 'Looter Shooter', en: 'Looter Shooter' },
    games: ['Warframe'],
    accentVar: '--card-sky',
    designTag: { vi: 'Drop Table & Long-Term Retention', en: 'Drop Tables & Retention Loops' },
    productLens: {
      vi: 'Vòng lặp farm – craft – build synergy kết hợp hệ thống giao dịch Platinum do người chơi dẫn dắt giúp giữ chân hàng nghìn giờ mà vẫn công bằng cho F2P.',
      en: 'Farm-craft-mod synergy paired with a player-driven Platinum market sustains thousands of hours while keeping F2P progression viable.',
    },
  },
  {
    id: 'moba',
    genre: { vi: 'MOBA', en: 'MOBA' },
    games: ['League of Legends', 'Wild Rift'],
    accentVar: '--card-sky',
    designTag: { vi: 'Session Pacing & Counterplay', en: 'Session Pacing & Counterplay' },
    productLens: {
      vi: 'So sánh trực tiếp LoL PC và Wild Rift cho thấy cách rút gọn bản đồ, tăng tốc độ vàng và mục tiêu để nén trải nghiệm 35 phút xuống 15 phút trên mobile.',
      en: 'Comparing LoL PC against Wild Rift highlights how shrinking map scale and gold tempo compresses a 35-minute arc into a crisp 15-minute mobile loop.',
    },
  },
  {
    id: 'fighting',
    genre: { vi: 'Fighting', en: 'Fighting' },
    games: ['Street Fighter V', 'Bloody Roar 2'],
    accentVar: '--card-crimson',
    designTag: { vi: 'Frame Data & Neutral Game', en: 'Frame Data & Neutral Game' },
    productLens: {
      vi: 'Startup, active và recovery frames tạo nên thế oẳn-tù-tì tốc độ cao; nền tảng trực tiếp giúp tôi thiết kế hitbox và nhịp moveset trong mod Elden Ring.',
      en: 'Startup, active, and recovery frames create high-speed mind games—directly informing how I tune hitboxes and combo flow in Elden Ring mods.',
    },
  },
  {
    id: 'platformer',
    genre: { vi: 'Platformer', en: 'Platformer' },
    games: ['Mega Man X4', 'Astro Bot'],
    accentVar: '--card-sun',
    designTag: { vi: 'Level Onboarding Không Lời', en: 'Wordless Level Onboarding' },
    productLens: {
      vi: 'Dạy người chơi cơ chế mới qua môi trường an toàn trước khi nâng độ khó (coyote time, nhịp nhảy-dash, phản hồi âm thanh/rung tức thì).',
      en: 'Introduces mechanics safely through level geometry before escalating challenge—backed by tight movement feel and tactile feedback.',
    },
  },
  {
    id: 'racing',
    genre: { vi: 'Racing', en: 'Racing' },
    games: ['Asphalt 8', 'Asphalt 9'],
    accentVar: '--card-crimson',
    designTag: { vi: 'Arcade Juice & Live-Ops', en: 'Arcade Juice & Live-Ops' },
    productLens: {
      vi: 'Cảm giác tốc độ nhờ FOV boost, nitro chain và đường đua ngắn kịch tính; đồng thời là case study rõ nét về hệ thống nâng cấp xe & năng lượng trên mobile.',
      en: 'High-octane sensation via FOV kicks and nitro chains on bite-sized tracks, paired with mobile car-upgrade gating and live-ops events.',
    },
  },
  {
    id: 'cozy',
    genre: { vi: 'Cozy / Life Sim', en: 'Cozy / Life Sim' },
    games: ['Stardew Valley', 'Doraemon: Story of Seasons'],
    accentVar: '--card-sun',
    designTag: { vi: 'Intrinsic Motivation & Daily Loop', en: 'Intrinsic Goals & Daily Loop' },
    productLens: {
      vi: 'Chu kỳ ngày–mùa ngắn gọn tạo cảm giác "thêm 1 ngày nữa thôi" nhờ nhiều mục tiêu song song (nông trại, quan hệ, mở khóa khu vực) mà không ép buộc.',
      en: 'Short day/season cycles spark the "one more day" hook through overlapping self-chosen goals without punitive pressure.',
    },
  },
  {
    id: 'sandbox',
    genre: { vi: 'Sandbox', en: 'Sandbox' },
    games: ['Minecraft', 'Terraria'],
    accentVar: '--card-sky',
    designTag: { vi: 'Emergent Systems & Progression', en: 'Emergent Systems & Boss Ladder' },
    productLens: {
      vi: 'Minecraft tối đa hóa tự do sáng tạo từ quy tắc tối giản; Terraria khéo léo lồng ghép thang tiến trình boss chặt chẽ ngay trong thế giới mở.',
      en: 'Minecraft unlocks limitless creativity from simple rules, while Terraria embeds a razor-sharp boss progression ladder inside an open sandbox.',
    },
  },
  {
    id: 'boardgame',
    genre: { vi: 'Board Game', en: 'Board Game' },
    games: ['Coup', 'Exploding Kittens', 'Uno', 'Monopoly'],
    accentVar: '--card-lavender',
    designTag: { vi: 'Social Deduction & Information Asymmetry', en: 'Social Bluffing & Information Play' },
    productLens: {
      vi: 'Coup chứng minh chỉ cần 5 lá bài và thông tin bất đối xứng đã tạo ra chiều sâu tâm lý cực cao; bài học vàng về độ tinh gọn luật chơi khi thiết kế prototype.',
      en: 'Coup proves 5 roles and asymmetric information can generate intense mind games—a masterclass in ruleset minimalism for rapid prototyping.',
    },
  },
];

export const CORE_SKILLS: LocalizedText[] = [
  { vi: 'Phân tích hệ thống & Core Loop', en: 'Systems & Core Loop Analysis' },
  { vi: 'Reverse Engineering cấu trúc game', en: 'Game Structure Reverse Engineering' },
  { vi: 'Phân tích thuật toán & Toán logic', en: 'Algorithm Analysis & Math Logic' },
  { vi: 'Thiết kế Moveset & Frame-Data', en: 'Moveset & Frame-Data Design' },
  { vi: 'Điều chỉnh Model 3D (Blender)', en: '3D Model Adjustment (Blender)' },
  { vi: 'Nghiên cứu độc lập & Tự học nhanh', en: 'Independent Research & Self-Learning' },
  { vi: 'Thuyết trình & Trình bày review', en: 'Presentation & Review Pitching' },
];

export const TOOLKIT_ITEMS: ToolItem[] = [
  {
    name: 'Excel / Sheets',
    category: 'product',
    note: { vi: 'Bảng balance, phân bổ ID slot & mô phỏng xác suất', en: 'Balance sheets, ID-slot mapping & probability modeling' },
  },
  {
    name: 'Smithbox',
    category: 'modding',
    note: { vi: 'Chỉnh sửa param, vật phẩm, phép thuật & dữ liệu Elden Ring', en: 'Elden Ring params, spells, weapons & regulation editing' },
  },
  {
    name: 'DSAnimationStudio',
    category: 'modding',
    note: { vi: 'Biên tập TAE timeline: hitbox, VFX, SFX & cancel window', en: 'TAE timeline authoring: hitboxes, VFX, SFX & cancel windows' },
  },
  {
    name: 'WitchyBND',
    category: 'modding',
    note: { vi: 'Giải nén / đóng gói file BND & phân tích tài nguyên engine', en: 'Unpacking/repacking BND archives & inspecting engine assets' },
  },
  {
    name: 'Blender + MCP',
    category: 'creative',
    note: { vi: 'Chỉnh sửa mesh, rig vũ khí & quy trình 3D hỗ trợ AI', en: 'Mesh edits, weapon rigging & AI-assisted 3D pipelines' },
  },
  {
    name: 'VS Code & Antigravity',
    category: 'ai',
    note: { vi: 'Lập trình script tự động hóa & xây dựng công cụ hỗ trợ', en: 'Automation scripting & rapid tooling development' },
  },
  {
    name: 'Photoshop & Canva',
    category: 'creative',
    note: { vi: 'Dựng wireframe, icon, slide phân tích & teardown trực quan', en: 'Wireframes, emblems, teardown decks & visual communication' },
  },
  {
    name: 'Gemini & ChatGPT',
    category: 'ai',
    note: { vi: 'Tăng tốc nghiên cứu cấu trúc nhị phân, viết script & tài liệu', en: 'Accelerating binary-format research, scripting & documentation' },
  },
];

export const LANGUAGE_SKILLS: LanguageSkill[] = [
  {
    name: 'Lua',
    usage: { vi: 'Scripting logic hành vi AI / event & tinh chỉnh cơ chế mod', en: 'Behavior/event scripting & custom mod logic hooks' },
  },
  {
    name: 'Python',
    usage: { vi: 'Phân tích dữ liệu, so sánh file param & tự động hóa merge ID', en: 'Data parsing, param diffing & automated ID-merge scripts' },
  },
  {
    name: 'Java',
    usage: { vi: 'Nền tảng OOP, cấu trúc dữ liệu & tư duy thuật toán bài bản', en: 'OOP fundamentals, data structures & algorithmic problem solving' },
  },
];
