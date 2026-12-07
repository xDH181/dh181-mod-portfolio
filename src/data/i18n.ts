import type { Language } from './portfolioConfig';

export interface Dictionary {
  nav: {
    hero: string;
    about: string;
    skills: string;
    projects: string;
    contact: string;
    langToggleLabel: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    scrollCta: string;
    muteLabel: string;
    unmuteLabel: string;
    loopActive: string;
    loopPaused: string;
  };
  about: {
    sectionTag: string;
    sectionTitle: string;
    educationLabel: string;
    experienceLabel: string;
    experienceSummary: string;
    jdCardHeader: string;
    jdCardSubtitle: string;
    literacyTitle: string;
    literacySubtitle: string;
    literacyHint: string;
    productLensLabel: string;
  };
  skills: {
    sectionTag: string;
    sectionTitle: string;
    cloudTitle: string;
    cloudSubtitle: string;
    coreSkillsLabel: string;
    toolsLabel: string;
    languagesLabel: string;
    workflowNote: string;
  };
  projects: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    inspectCta: string;
    vaultTitle: string;
    vaultSubtitle: string;
    vaultToggleOpen: string;
    vaultToggleClose: string;
    allFilter: string;
    modalProblem: string;
    modalProductDesign: string;
    modalBalance: string;
    modalExecution: string;
    modalTools: string;
    closeModal: string;
  };
  contact: {
    badge: string;
    heading: string;
    subheading: string;
    copyEmail: string;
    copiedEmail: string;
    callLabel: string;
    githubLabel: string;
    configHint: string;
  };
}

export const DICTIONARY: Record<Language, Dictionary> = {
  vi: {
    nav: {
      hero: 'Mở đầu',
      about: 'Hồ sơ',
      skills: 'Kỹ năng',
      projects: 'Dự án Mod',
      contact: 'Liên hệ',
      langToggleLabel: 'Chuyển sang Tiếng Anh',
    },
    hero: {
      badge: 'P2 · PRODUCT — GAME PRODUCT INTERN',
      headline: 'Lê Hải Đăng',
      subheadline: 'Phân tích vì sao game cuốn — và tự tay mod để kiểm chứng cơ chế.',
      scrollCta: 'Cuộn xuống khám phá hồ sơ',
      muteLabel: 'Tắt tiếng clip',
      unmuteLabel: 'Bật tiếng clip',
      loopActive: 'AUTO-LOOP ACTIVE',
      loopPaused: 'PAUSED OFF-SCREEN',
    },
    about: {
      sectionTag: 'TRANG 02 · CHÂN DUNG & ĐỘ KHỚP JD',
      sectionTitle: 'Tư duy Product, tay nghề Modder',
      educationLabel: 'Học vấn',
      experienceLabel: 'Kinh nghiệm thực chiến',
      experienceSummary:
        'Tự nghiên cứu reverse engineering & modding chuyên sâu cho Elden Ring: giải xung đột mega modpack, thiết kế phép mới và xây dựng moveset độc lập hoàn chỉnh.',
      jdCardHeader: 'TRỌNG TÂM CỦA VAI · P2 PRODUCT',
      jdCardSubtitle: 'Đối chiếu trực tiếp năng lực với JD Game Product Intern',
      literacyTitle: 'Bản đồ 11 Thể loại Game đã chơi',
      literacySubtitle: 'Chọn từng thể loại để xem góc nhìn phân tích Game Product',
      literacyHint: '11 thể loại · 25+ đầu game',
      productLensLabel: 'Góc nhìn Product / Core Loop',
    },
    skills: {
      sectionTag: 'TRANG 02.1 · HỆ THỐNG KỸ NĂNG & CÔNG CỤ',
      sectionTitle: 'Trong đầu một Game Product Thinker',
      cloudTitle: 'CORE CAPABILITIES',
      cloudSubtitle: 'Kết hợp phân tích hệ thống, toán logic và công cụ thực thi nhanh',
      coreSkillsLabel: 'Kỹ năng cốt lõi',
      toolsLabel: 'Bộ công cụ thực chiến',
      languagesLabel: 'Ngôn ngữ lập trình',
      workflowNote:
        'Dùng Excel/Sheets lập bảng balance & ID map, kết hợp Smithbox + DSAnimationStudio + AI workflow để prototype nhanh ý tưởng cơ chế.',
    },
    projects: {
      sectionTag: 'TRANG 03 · BẰNG CHỨNG TỰ LÀM KHÔNG AI GIAO',
      sectionTitle: 'Dự án Mod Elden Ring',
      sectionSubtitle:
        'Mỗi bản mod là một bài toán Product: chọn cơ chế gì để đáng chơi, cân bằng risk–reward ra sao và hiện thực hóa không phá vỡ game gốc.',
      inspectCta: 'Xem Product Breakdown & Video',
      vaultTitle: 'Kho 9 Video Thực Nghiệm (Full Mod Vault)',
      vaultSubtitle: 'Xem trọn bộ 9 clip thử nghiệm phép, domain, animation & DSAnimationStudio',
      vaultToggleOpen: 'Mở kho đủ 9 clip',
      vaultToggleClose: 'Thu gọn kho clip',
      allFilter: 'Tất cả (9)',
      modalProblem: 'Bài toán & Mục tiêu (Why Build This?)',
      modalProductDesign: 'Thiết kế Cơ chế & Trải nghiệm (Core Mechanic)',
      modalBalance: 'Cân bằng, Hitbox & Cảm giác đánh (Balance & Juice)',
      modalExecution: 'Hiện thực hóa Kỹ thuật (Reverse Engineering)',
      modalTools: 'Công cụ & Kỹ thuật đã dùng',
      closeModal: 'Đóng chi tiết',
    },
    contact: {
      badge: 'SẴN SÀNG CHO VỊ TRÍ GAME PRODUCT INTERN',
      heading: 'Cùng xây những cơ chế game đáng nhớ.',
      subheading:
        'Liên hệ trực tiếp để trao đổi về teardown game, bảng balance hoặc các bản mod Elden Ring của tôi.',
      copyEmail: 'Sao chép Email',
      copiedEmail: 'Đã sao chép!',
      callLabel: 'Điện thoại',
      githubLabel: 'GitHub',
      configHint: 'Cập nhật liên hệ thực tế tại src/data/portfolioConfig.ts',
    },
  },
  en: {
    nav: {
      hero: 'Intro',
      about: 'Profile',
      skills: 'Skills',
      projects: 'Mod Projects',
      contact: 'Contact',
      langToggleLabel: 'Switch to Vietnamese',
    },
    hero: {
      badge: 'P2 · PRODUCT — GAME PRODUCT INTERN',
      headline: 'Le Hai Dang',
      subheadline: 'Dissecting why games feel great — and building mods to prove the mechanics.',
      scrollCta: 'Scroll to explore portfolio',
      muteLabel: 'Mute video',
      unmuteLabel: 'Unmute video',
      loopActive: 'AUTO-LOOP ACTIVE',
      loopPaused: 'PAUSED OFF-SCREEN',
    },
    about: {
      sectionTag: 'PAGE 02 · IDENTITY & JD ALIGNMENT',
      sectionTitle: 'Product Mindset, Modder Execution',
      educationLabel: 'Education',
      experienceLabel: 'Hands-On Experience',
      experienceSummary:
        'Self-taught Elden Ring reverse engineering & modding: resolving mega-modpack slot conflicts, designing new spells from recombined animations, and authoring standalone weapon movesets.',
      jdCardHeader: 'ROLE FOCUS · P2 PRODUCT',
      jdCardSubtitle: 'Direct competency match against the Game Product Intern JD',
      literacyTitle: '11-Genre Game Literacy Atlas',
      literacySubtitle: 'Select any genre to inspect my Game Product takeaway',
      literacyHint: '11 genres · 25+ titles',
      productLensLabel: 'Product Lens / Core Loop Takeaway',
    },
    skills: {
      sectionTag: 'PAGE 02.1 · SKILLS & TOOLKIT',
      sectionTitle: 'Inside a Game Product Thinker’s Mind',
      cloudTitle: 'CORE CAPABILITIES',
      cloudSubtitle: 'Bridging systems analysis, math/logic, and rapid hands-on prototyping',
      coreSkillsLabel: 'Core Skills',
      toolsLabel: 'Production & Modding Tools',
      languagesLabel: 'Languages',
      workflowNote:
        'Using Excel/Sheets for balance sheets & ID mapping alongside Smithbox, DSAnimationStudio, and AI-assisted workflows to prototype mechanics fast.',
    },
    projects: {
      sectionTag: 'PAGE 03 · SELF-INITIATED PROOF OF WORK',
      sectionTitle: 'Elden Ring Mod Projects',
      sectionSubtitle:
        'Every mod is a product case study: deciding what mechanic earns its slot, tuning risk–reward, and shipping cleanly without breaking base game assets.',
      inspectCta: 'Inspect Product Breakdown & Video',
      vaultTitle: 'Full 9-Clip Mod Vault',
      vaultSubtitle: 'Browse all 9 gameplay captures covering domains, spells, movesets & DSA tests',
      vaultToggleOpen: 'Open all 9 clips',
      vaultToggleClose: 'Collapse vault',
      allFilter: 'All (9)',
      modalProblem: 'Problem & Intent (Why Build This?)',
      modalProductDesign: 'Mechanic & Experience Design (Core Loop)',
      modalBalance: 'Balance, Hitbox & Game Feel (Juice)',
      modalExecution: 'Technical Execution (Reverse Engineering)',
      modalTools: 'Tools & Methods',
      closeModal: 'Close details',
    },
    contact: {
      badge: 'OPEN FOR GAME PRODUCT INTERNSHIP',
      heading: 'Let’s build mechanics players remember.',
      subheading:
        'Reach out to chat about game teardowns, balance sheets, or my Elden Ring modding work.',
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied!',
      callLabel: 'Phone',
      githubLabel: 'GitHub',
      configHint: 'Update real contact details in src/data/portfolioConfig.ts',
    },
  },
};
