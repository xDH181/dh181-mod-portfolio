# TECHNICAL SPECIFICATION — DH181 Portfolio (`Mod_Porfolio`)

> **Vai trò thực hiện:** Agent A (Architect)  
> **Đầu vào:** `docs/specs/PRODUCT_BRIEF.md`, `DESIGN.md`, `Guide.txt`, `info/porfolioInfo.txt`, `info/JD.png`

---

## 1. Tech Stack & Architecture Decisions
- **Framework:** Vite 6 + React 19 + TypeScript 5.8 (strict mode).
- **Styling:** Tailwind CSS v4 + Design Token layer (`src/styles/tokens.css`).
- **Motion:** `gsap` 3 + `@gsap/react` (ScrollTrigger + ScrollToPlugin + `gsap.matchMedia()`).
- **Icons:** `lucide-react` (UI chrome icons — không dùng emoji thô cho nút điều khiển).
- **Testing:** Vitest + `@testing-library/react` cho unit test logic thuần (i18n, viewport media selection, video play/pause state machine, data integrity).
- **Deployment Target:** Static SPA trên Vercel / Cloudflare Pages / GitHub Pages (0 backend, toàn bộ media tối ưu trong `public/media/`).

---

## 2. Information Architecture (4 Full-Viewport Chapters)

| Chapter | ID | Theme Layer | Inspiration | Nội dung cốt lõi |
| :--- | :--- | :--- | :--- | :--- |
| **Page 1** | `#hero` | Dark Cinematic | `HeroClip.mp4` / `banner.mp4` | Video auto-loop responsive theo orientation (16:9 desktop, 9:16 mobile), chỉ dừng khi ra khỏi viewport 100%, HUD tên & vai trò `P2 · GAME PRODUCT INTERN`, nút bật/tắt tiếng, scroll cue mượt. |
| **Page 2** | `#about` | Bright Neo-Brutalist | `H1.png`, `V1.png`, `JD.png` | Hero Prinny (`P0.png` / `P2.png`), Logotype **Lê Hải Đăng — DH181**, Học vấn TDTU, Thẻ **JD Fit Matrix** (5 thanh ngang), Khối **11-Genre Game Literacy Atlas** tương tác (bấm chọn thể loại xem *Product Lens*). |
| **Page 2.1** | `#skills` | Bright Neo-Brutalist | `V2.png`, `P1.png`, `G1.gif` | Đám mây tư duy **Product & Systems Thinking**, nhóm kỹ năng cốt lõi (Reverse Engineering, Phân tích thuật toán, Thiết kế moveset, Model 3D, Thuyết trình), Toolset (Smithbox, DSAnimationStudio, WitchyBND, Blender+MCP, Excel, AI Workflow), Ngôn ngữ (Lua, Python, Java). |
| **Page 3** | `#projects` | Dark Forge Contrast | `H2.png`, `V3.png`, `Malevolent.png` | **4 Flagship Elden Ring Mod Case Studies** (bố cục pyramid/staggered trên PC, paired cards trên Mobile), Modal **Game Product Breakdown** (Problem → Core Loop/Mechanic → Balance/Hitbox/VFX → Technical Execution), **9-Clip Mod Vault** mở rộng xem toàn bộ 9 video lazy-load, và **Contact Footer** (Copy Email, SĐT, GitHub). |

---

## 3. Media Optimization Pipeline (Giữ nguyên 100% file gốc)
Toàn bộ thư mục `asset/`, `info/`, `video/`, `Guide.txt` được **giữ nguyên gốc không chỉnh sửa**.  
Các bản web-optimized được xuất sang `public/media/` thông qua `ffmpeg`:
- **Images & GIFs:** Copy sang `public/media/images/` (`P0.png`, `P1.png`, `P2.png`, `Malevolent.png`, `G1.gif`, `mouse.gif`).
- **Hero Videos:**
  - `public/media/hero-desktop.mp4` (H.264, `faststart`, muted/audio track giữ nhẹ, 1280×720, CRF 26, ~2–3 MB) + `hero-desktop-poster.jpg`.
  - `public/media/hero-mobile.mp4` (H.264, `faststart`, 720×1280, CRF 26, ~2–3 MB) + `hero-mobile-poster.jpg`.
- **9 Mod Showcase Videos (`public/media/videos/`):**
  - Mã hóa H.264 `yuv420p` + `movflags +faststart`, scale 720p (`1280x720`), CRF 28, audio AAC 96k → mỗi clip ~1.5–4 MB (tổng ~25 MB thay vì 217 MB), đi kèm ảnh poster `.jpg` riêng để `CLS = 0` và chỉ tải video khi vào tầm nhìn hoặc người dùng bấm phát!

---

## 4. Directory Structure
```text
projects/Mod_Porfolio/
├── asset/                        # [ORIGINAL - READ ONLY]
├── info/                         # [ORIGINAL - READ ONLY]
├── video/                        # [ORIGINAL - READ ONLY]
├── Guide.txt                     # [ORIGINAL - READ ONLY]
├── DESIGN.md                     # Design System & Tokens
├── AGENTS.md                     # Project-local Agent instructions
├── .agents/skills.json           # Workspace skill inheritance
├── .codex/skills/                # Junction -> workspace skills
├── docs/
│   ├── agents/
│   │   ├── GATE_STATE.md
│   │   └── CHECKPOINTS.md
│   └── specs/
│       ├── PRODUCT_BRIEF.md
│       └── SPEC.md
├── public/media/                 # Web-optimized copies (images, posters, mp4s)
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── styles/
│   │   ├── tokens.css            # 3-tier design tokens
│   │   └── global.css            # Tailwind v4 + base utilities + cursor/motion rules
│   ├── data/
│   │   ├── portfolioConfig.ts    # Contact links (easy to edit), metadata, media paths
│   │   ├── i18n.ts               # Bilingual VN / EN dictionary
│   │   ├── gameLiteracy.ts       # 11 game genres + Game Product takeaways
│   │   └── projects.ts           # 4 Flagship Mod Case Studies + all 9 Mod Vault clips
│   ├── hooks/
│   │   ├── useLanguage.tsx       # VN/EN context & localStorage persistence
│   │   ├── useHeroPlayback.ts    # Auto-loop + strict pause when 0% visible
│   │   └── usePointerCapability.ts # Fine pointer + reduced-motion detection
│   ├── components/
│   │   ├── PrinnyCursor.tsx      # Custom mouse.gif GPU cursor (Gate 2)
│   │   ├── TopNav.tsx            # Minimal floating HUD nav + VN/EN toggle (Gate 2)
│   │   ├── HeroSection.tsx       # Page 1 responsive video banner (Gate 2)
│   │   ├── AboutSection.tsx      # Page 2 Bio + JD Fit + 11-Genre Atlas (Gate 3)
│   │   ├── SkillsSection.tsx     # Page 2.1 Thought-Cloud Skills & Toolkit (Gate 3)
│   │   ├── ProjectsSection.tsx   # Page 3 4 Flagship Mods + 9-Clip Vault (Gate 4)
│   │   ├── ProjectModal.tsx      # Case Study Product Breakdown Modal (Gate 4)
│   │   └── ContactFooter.tsx     # Recruiter CTA Footer (Gate 4)
│   └── __tests__/                # Vitest unit tests
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 5. Gate Execution Plan (4 Gates)
- **Gate 1 (`work/gate-01-foundation`):** Docs (`PRODUCT_BRIEF`, `DESIGN`, `SPEC`), isolated Git baseline, project scaffold, `ffmpeg` media optimization into `public/media/`, core data/config/i18n/tokens, foundation shell + unit tests + build green.
- **Gate 2 (`work/gate-02-hero-and-motion`):** Page 1 Hero Banner (`hero-desktop.mp4` / `hero-mobile.mp4` auto-loop + strict out-of-view pause), `PrinnyCursor` (`mouse.gif`), `TopNav` (VN/EN toggle + section indicator), GSAP smooth page transitions.
- **Gate 3 (`work/gate-03-bio-and-skills`):** Page 2 (`AboutSection` with `P0`/`P2`, JD 5-bar Fit Matrix, interactive 11-Genre Game Literacy Atlas) + Page 2.1 (`SkillsSection` with Thought Cloud SVG, `P1`/`G1.gif`, Tools & Languages).
- **Gate 4 (`work/gate-04-projects-and-qa`):** Page 3 (`ProjectsSection` with 4 Flagship Mod Case Studies, `Malevolent.png`, `ProjectModal` Product Breakdown, 9-Clip Mod Vault, `ContactFooter`) + Independent Agent D Visual QA across all 5 viewports (`390×844`, `768×1024`, `1280×720`, `1440×900`, `1920×1080`).
