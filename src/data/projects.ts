import type { LocalizedText } from './portfolioConfig';

export type ModCategory = 'domain' | 'spell' | 'moveset' | 'tooling';

export interface ModClip {
  id: string;
  title: LocalizedText;
  category: ModCategory;
  categoryLabel: LocalizedText;
  videoSrc: string;
  posterSrc: string;
  durationLabel: string;
  summary: LocalizedText;
}

export interface FlagshipProject {
  id: string;
  indexLabel: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  badgeText: LocalizedText;
  emblemSrc?: string;
  primaryClipId: string;
  relatedClipIds: string[];
  accentColor: string;
  metrics: { label: LocalizedText; value: string }[];
  breakdown: {
    problem: LocalizedText;
    productDesign: LocalizedText;
    balance: LocalizedText;
    execution: LocalizedText;
  };
  tools: string[];
}

export const MOD_VAULT_CLIPS: ModClip[] = [
  {
    id: 'sukuna-domain-2',
    title: { vi: 'Malevolent Shrine v2 — Mở Lãnh Địa', en: 'Malevolent Shrine v2 — Domain Expansion' },
    category: 'domain',
    categoryLabel: { vi: 'Domain / VFX', en: 'Domain / VFX' },
    videoSrc: '/media/videos/sukuna-domain-2.mp4',
    posterSrc: '/media/posters/sukuna-domain-2.jpg',
    durationLabel: '0:27',
    summary: {
      vi: 'Phiên bản hoàn thiện với đền thờ triệu hồi, nhịp chém liên hoàn AoE và đồng bộ hiệu ứng âm thanh – thị giác.',
      en: 'Polished iteration featuring full shrine summon, rhythmic AoE slash ticks, and layered VFX/SFX synchronization.',
    },
  },
  {
    id: 'sukuna-domain',
    title: { vi: 'Malevolent Shrine v1 — Prototype', en: 'Malevolent Shrine v1 — Prototype' },
    category: 'domain',
    categoryLabel: { vi: 'Domain / VFX', en: 'Domain / VFX' },
    videoSrc: '/media/videos/sukuna-domain.mp4',
    posterSrc: '/media/posters/sukuna-domain.jpg',
    durationLabel: '0:13',
    summary: {
      vi: 'Bản thử nghiệm đầu kiểm chứng thời điểm kích hoạt lãnh địa và bán kính hitbox liên tục.',
      en: 'Early prototype validating domain trigger timing and continuous slash hitbox radius.',
    },
  },
  {
    id: 'into-shadow-spell',
    title: { vi: 'Into Shadow — Phép Lặn Bóng Tối', en: 'Into Shadow — Custom Stealth Spell' },
    category: 'spell',
    categoryLabel: { vi: 'Spell / Cơ chế', en: 'Spell / Mechanic' },
    videoSrc: '/media/videos/into-shadow-spell.mp4',
    posterSrc: '/media/posters/into-shadow-spell.jpg',
    durationLabel: '0:24',
    summary: {
      vi: 'Tái tổ hợp hoạt ảnh sẵn có thành cơ chế lặn bóng né đòn và trồi lên phản công hoàn toàn mới.',
      en: 'Recombines native Elden Ring animations into a brand-new shadow-dive evasion and counter-strike mechanic.',
    },
  },
  {
    id: 'shadow-clone',
    title: { vi: 'Shadow Clone — Phân Thân Đánh Lạc Hướng', en: 'Shadow Clone — Decoy & Burst' },
    category: 'spell',
    categoryLabel: { vi: 'Spell / Cơ chế', en: 'Spell / Mechanic' },
    videoSrc: '/media/videos/shadow-clone.mp4',
    posterSrc: '/media/posters/shadow-clone.jpg',
    durationLabel: '0:24',
    summary: {
      vi: 'Thử nghiệm cơ chế tạo ảo ảnh/phân thân kết hợp chuỗi đòn đánh để mở rộng lựa chọn chiến thuật.',
      en: 'Experimental decoy-clone spell adding tactical spacing and follow-up combo options.',
    },
  },
  {
    id: 'new-gate-of-babylon',
    title: { vi: 'New Gate of Babylon — Chuỗi Đòn & Vũ Khí', en: 'New Gate of Babylon — Custom Moveset' },
    category: 'moveset',
    categoryLabel: { vi: 'Moveset / Combo', en: 'Moveset / Combo' },
    videoSrc: '/media/videos/new-gate-of-babylon.mp4',
    posterSrc: '/media/posters/new-gate-of-babylon.jpg',
    durationLabel: '0:15',
    summary: {
      vi: 'Thiết kế đối tượng vũ khí/moveset mới độc lập (không ghi đè gốc) với nhịp phóng đạn, VFX, SFX & hitbox đầy đủ.',
      en: 'Standalone non-destructive moveset object with sequenced projectile spacing, custom VFX, SFX, and hitbox timing.',
    },
  },
  {
    id: 'change-fly-animation',
    title: { vi: 'Custom Fly Animation — Chuyển Động Trên Không', en: 'Custom Fly Animation — Aerial Motion' },
    category: 'moveset',
    categoryLabel: { vi: 'Moveset / Combo', en: 'Moveset / Combo' },
    videoSrc: '/media/videos/change-fly-animation.mp4',
    posterSrc: '/media/posters/change-fly-animation.jpg',
    durationLabel: '0:20',
    summary: {
      vi: 'Điều chỉnh state transition và blend hoạt ảnh bay giúp nhân vật di chuyển trên không tự nhiên, không khựng khung hình.',
      en: 'Re-authored aerial animation state transitions and blend curves for fluid airborne locomotion.',
    },
  },
  {
    id: 'transform-1',
    title: { vi: 'Character Transform Test #1', en: 'Character Transform Test #1' },
    category: 'moveset',
    categoryLabel: { vi: 'Moveset / Combo', en: 'Moveset / Combo' },
    videoSrc: '/media/videos/transform-1.mp4',
    posterSrc: '/media/posters/transform-1.jpg',
    durationLabel: '0:15',
    summary: {
      vi: 'Thử nghiệm chuỗi chuyển trạng thái biến hình gắn kèm VFX bùng nổ và chuyển đổi stance chiến đấu.',
      en: 'Transformation state sequence pairing burst VFX cues with combat stance switching.',
    },
  },
  {
    id: 'transform-2',
    title: { vi: 'Character Transform Test #2', en: 'Character Transform Test #2' },
    category: 'moveset',
    categoryLabel: { vi: 'Moveset / Combo', en: 'Moveset / Combo' },
    videoSrc: '/media/videos/transform-2.mp4',
    posterSrc: '/media/posters/transform-2.jpg',
    durationLabel: '0:17',
    summary: {
      vi: 'Tinh chỉnh nhịp camera, tốc độ animation và hiệu ứng ánh sáng cho pha chuyển dạng nâng cao.',
      en: 'Refined animation tempo, lighting accents, and transition timing for an upgraded transformation state.',
    },
  },
  {
    id: 'test-in-dsa',
    title: { vi: 'DSAnimationStudio — Kiểm Thử Timeline TAE', en: 'DSAnimationStudio — TAE Timeline Audit' },
    category: 'tooling',
    categoryLabel: { vi: 'Tooling / DSA', en: 'Tooling / DSA' },
    videoSrc: '/media/videos/test-in-dsa.mp4',
    posterSrc: '/media/posters/test-in-dsa.jpg',
    durationLabel: '0:07',
    summary: {
      vi: 'Cận cảnh quy trình căn chỉnh frame hitbox, event VFX/SFX và cancel window trực tiếp trong DSAnimationStudio.',
      en: 'Behind-the-scenes TAE frame editing for hitbox windows, VFX/SFX triggers, and cancel timing in DSAnimationStudio.',
    },
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'malevolent-shrine',
    indexLabel: '01 · DOMAIN MECHANIC',
    title: { vi: 'Malevolent Shrine — Sukuna Domain', en: 'Malevolent Shrine — Sukuna Domain' },
    subtitle: {
      vi: 'Thiết kế kỹ năng AoE tối thượng cân bằng giữa độ hoành tráng thị giác và khả năng đọc chiến trường.',
      en: 'Ultimate AoE domain skill balancing spectacle, spatial readability, and multi-tick combat pacing.',
    },
    badgeText: { vi: 'VFX · SFX · AoE Pacing', en: 'VFX · SFX · AoE Pacing' },
    emblemSrc: '/media/images/Malevolent.png',
    primaryClipId: 'sukuna-domain-2',
    relatedClipIds: ['sukuna-domain-2', 'sukuna-domain'],
    accentColor: '#e85d2a',
    metrics: [
      { label: { vi: 'Vòng lặp tinh chỉnh', en: 'Iterations' }, value: 'v1 → v2' },
      { label: { vi: 'Trọng tâm Product', en: 'Product Focus' }, value: 'Telegraph & DPS' },
    ],
    breakdown: {
      problem: {
        vi: 'Các kỹ năng diện rộng (AoE) quá mạnh thường gây rối màn hình và phá vỡ nhịp né đòn cốt lõi của Elden Ring nếu không có tín hiệu cảnh báo và thời gian vận chiêu hợp lý.',
        en: 'High-spectacle AoE skills often cause visual clutter and trivialize Elden Ring’s core dodge loop unless cast commitment and damage cadence are deliberately tuned.',
      },
      productDesign: {
        vi: 'Chia kỹ năng thành 3 pha rõ ràng: (1) Hand-sign vận chiêu tạo khoảng hở rủi ro, (2) Triệu hồi đền thờ xác lập ranh giới lãnh địa, (3) Xung nhịp chém đa hit gây áp lực liên tục trong vùng ảnh hưởng.',
        en: 'Structured into 3 readable phases: (1) high-commitment startup hand-sign, (2) shrine manifestation establishing spatial boundaries, and (3) pulsed multi-hit slash waves.',
      },
      balance: {
        vi: 'Kiểm soát mật độ tick damage theo khung hình để sát thương cộng dồn xứng đáng với chi phí FP & thời gian đứng yên, đồng thời tinh chỉnh âm thanh/ánh sáng để không che mất đòn phản công của boss.',
        en: 'Tuned per-tick damage cadence against FP cost and cast vulnerability while keeping lighting contrast readable against boss attacks.',
      },
      execution: {
        vi: 'Dựng cấu trúc event TAE trong DSAnimationStudio, phối hợp VFX/SFX và thông số đạn/vùng ảnh hưởng qua Smithbox; kiểm thử đối chiếu giữa bản v1 và v2.',
        en: 'Authored TAE event tracks in DSAnimationStudio, linked VFX/SFX & bullet params in Smithbox, and validated combat feel from v1 to v2.',
      },
    },
    tools: ['DSAnimationStudio', 'Smithbox', 'WitchyBND', 'VFX/SFX Sync'],
  },
  {
    id: 'into-shadow',
    indexLabel: '02 · RECOMBINED SPELL',
    title: { vi: 'Into Shadow & Shadow Clone', en: 'Into Shadow & Shadow Clone' },
    subtitle: {
      vi: 'Tạo cơ chế phép hoàn toàn mới bằng cách tái cấu trúc tài nguyên hoạt ảnh sẵn có — chi phí asset thấp, chiều sâu chiến thuật cao.',
      en: 'Inventing a fresh stealth-combat mechanic by recombining existing animations—minimal asset overhead, high tactical depth.',
    },
    badgeText: { vi: 'Zero New Rig · New Mechanic', en: 'Asset Reuse · New Mechanic' },
    primaryClipId: 'into-shadow-spell',
    relatedClipIds: ['into-shadow-spell', 'shadow-clone'],
    accentColor: '#6366f1',
    metrics: [
      { label: { vi: 'Tái sử dụng asset', en: 'Asset Reuse' }, value: '100% Native' },
      { label: { vi: 'Trọng tâm Product', en: 'Product Focus' }, value: 'Risk–Reward' },
    ],
    breakdown: {
      problem: {
        vi: 'Làm sao tạo ra một phép thuật mang lại lối chơi lẩn trốn & phản kích hoàn toàn mới mà không cần đội ngũ animator dựng mới hàng chục motion capture?',
        en: 'How can a small team ship a distinct stealth-and-ambush spell loop without expensive net-new mocap production?',
      },
      productDesign: {
        vi: 'Chọn lọc, cắt ghép và sắp xếp lại chuỗi hoạt ảnh có sẵn của game thành một vòng lặp liền mạch: lặn vào bóng (vô hình/i-frame ngắn) → tái định vị → trồi lên dứt điểm hoặc gọi Shadow Clone đánh lạc hướng.',
        en: 'Curated and re-sequenced native animations into a cohesive loop: shadow dive (brief evasion) → reposition → ambush emerge or deploy a Shadow Clone decoy.',
      },
      balance: {
        vi: 'Giới hạn thời lượng cửa sổ i-frame và thiết kế recovery frame sau khi trồi lên để người chơi buộc phải đọc nhịp boss thay vì spam vô hạn.',
        en: 'Bounded invulnerability frames and recovery windows so players must read boss patterns rather than spamming safe evasions.',
      },
      execution: {
        vi: 'Reverse-engineer trạng thái nhân vật & SpEffect qua Smithbox, ghép timeline hoạt ảnh và gắn VFX bóng tối mượt mà trong DSAnimationStudio.',
        en: 'Reverse-engineered character states & SpEffects in Smithbox, spliced animation timelines, and layered shadow VFX in DSAnimationStudio.',
      },
    },
    tools: ['DSAnimationStudio', 'Smithbox', 'SpEffect Params', 'Lua / Behavior'],
  },
  {
    id: 'custom-moveset',
    indexLabel: '03 · STANDALONE MOVESET',
    title: { vi: 'Gate of Babylon & Custom Moveset', en: 'Gate of Babylon & Custom Moveset' },
    subtitle: {
      vi: 'Thiết kế chuỗi hành động độc lập cho vũ khí mới — không ghi đè game gốc, đầy đủ VFX, SFX, hitbox và animation bay/biến hình.',
      en: 'Non-destructive custom weapon moveset architecture complete with VFX, SFX, hitboxes, aerial flow, and stance transforms.',
    },
    badgeText: { vi: 'Non-Destructive Object', en: 'Non-Destructive Object' },
    primaryClipId: 'new-gate-of-babylon',
    relatedClipIds: ['new-gate-of-babylon', 'change-fly-animation', 'transform-1', 'transform-2'],
    accentColor: '#eab308',
    metrics: [
      { label: { vi: 'Ghi đè gốc', en: 'Base Overwrites' }, value: '0 (Isolated)' },
      { label: { vi: 'Trọng tâm Product', en: 'Product Focus' }, value: 'Combat Flow' },
    ],
    breakdown: {
      problem: {
        vi: 'Nhiều bản mod vũ khí ghi đè trực tiếp lên ID có sẵn khiến vũ khí cũ bị hỏng và gây xung đột khi ghép chung. Cần một kiến trúc tạo đối tượng moveset hoàn toàn độc lập.',
        en: 'Overwriting vanilla weapon IDs breaks existing content and creates merge conflicts. A clean standalone moveset entity was required.',
      },
      productDesign: {
        vi: 'Thiết kế toàn bộ nhịp combo (light/heavy/skill/aerial/transform) có bản sắc riêng: khoảng cách tung vũ khí Gate of Babylon, chuyển tiếp mượt giữa đứng đất – bay – biến hình.',
        en: 'Designed a full weapon identity across ground combos, Gate of Babylon projectile volleys, aerial locomotion, and stance transformations.',
      },
      balance: {
        vi: 'Cân chỉnh frame startup/active/recovery và cửa sổ cancel bằng tư duy game đối kháng (fighting-game frame data) để đòn đánh vừa có lực (impactful) vừa không mất công bằng.',
        en: 'Calibrated startup, active, recovery, and cancel windows using fighting-game frame-data principles for punchy yet fair combat.',
      },
      execution: {
        vi: 'Tạo ID đối tượng mới trong Smithbox, ánh xạ TAE riêng trên DSAnimationStudio, tùy biến mesh/vũ khí bằng Blender và gắn đủ VFX, SFX, hitbox đồng bộ.',
        en: 'Registered fresh weapon & behavior IDs in Smithbox, authored dedicated TAE sets in DSAnimationStudio, and adjusted assets in Blender.',
      },
    },
    tools: ['Smithbox', 'DSAnimationStudio', 'Blender + MCP', 'Frame-Data Tuning'],
  },
  {
    id: 'mega-modpack-merge',
    indexLabel: '04 · SYSTEMS & CONFLICT RESOLUTION',
    title: {
      vi: 'Merge Mega Modpack Elden Ring',
      en: 'Elden Ring Mega-Modpack Merge',
    },
    subtitle: {
      vi: 'Giải xung đột chồng lấn slot ID giữa các bản mod khổng lồ (Convergence + The Forge + Clever’s Modpack) bằng tư duy dữ liệu & thuật toán.',
      en: 'Resolving colliding ID slots across massive overhauls (Convergence + The Forge + Clever’s Modpack) via data-driven remapping.',
    },
    badgeText: { vi: 'Data Integrity · Reverse Engineering', en: 'Data Integrity · Reverse Engineering' },
    primaryClipId: 'test-in-dsa',
    relatedClipIds: ['test-in-dsa'],
    accentColor: '#10b981',
    metrics: [
      { label: { vi: 'Mod hợp nhất', en: 'Overhauls Merged' }, value: '3+ Mega Packs' },
      { label: { vi: 'Trọng tâm Product', en: 'Product Focus' }, value: 'Systems Logic' },
    ],
    breakdown: {
      problem: {
        vi: 'Các tác giả mod lớn (Convergence, The Forge, Clever’s Modpack) đều tận dụng cùng dải ID slot trống của Elden Ring, khiến game crash hoặc mất phép/vũ khí ngay khi cài song song.',
        en: 'Major overhaul mods independently claim the exact same unused ID ranges in Elden Ring, causing instant crashes, missing spells, or broken movesets when combined.',
      },
      productDesign: {
        vi: 'Xây dựng bản đồ phân bổ hệ thống (System Map & ID Registry) trong Excel để kiểm soát toàn bộ phụ thuộc chéo giữa Weapon, Magic, SpEffect, Bullet và Animation TAE.',
        en: 'Built a master ID Registry & dependency map in Excel tracking cross-references across Weapon, Magic, SpEffect, Bullet, and TAE animation tables.',
      },
      balance: {
        vi: 'Đảm bảo các vũ khí và phép sau khi quy hoạch lại không bị lệch tầng sức mạnh (power scaling) so với tiến trình gốc của Convergence.',
        en: 'Verified that remapped weapons and spells stay aligned with Convergence’s progression curve without unintended stat spikes.',
      },
      execution: {
        vi: 'Dùng WitchyBND giải nén, viết script Python hỗ trợ quét & đối chiếu xung đột, sau đó remap sạch từng liên kết trong Smithbox & kiểm chứng trực tiếp trên DSAnimationStudio.',
        en: 'Unpacked archives with WitchyBND, used Python scripts to diff conflicting IDs, remapped references in Smithbox, and verified animations in DSAnimationStudio.',
      },
    },
    tools: ['Excel Registry', 'Python Scripts', 'WitchyBND', 'Smithbox', 'DSAnimationStudio'],
  },
];

export function getClipById(id: string): ModClip {
  const found = MOD_VAULT_CLIPS.find((clip) => clip.id === id);
  if (!found) {
    throw new Error(`Unknown mod clip id: ${id}`);
  }
  return found;
}
