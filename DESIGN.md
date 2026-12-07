# DESIGN SYSTEM — DH181 Game Product Intern Portfolio (`Mod_Porfolio`)

> **Vai trò thực hiện:** Agent A (Architect) + `image-to-code` & `visual-design`  
> **Định hướng phong cách (Gate 5 Refined):** **Unified Hero Prinny Palette (Prinny Midnight Cobalt × Prinny Belly Frost × Scarf Crimson × Beak Gold)**

---

## 1. Visual Reference Extraction (`image-to-code` Analysis)

### 1.1 Nguồn tham chiếu đã phân tích
1. **`info/JD.png` (P2 · PRODUCT — Game Product Intern):**
   - Bề mặt giấy sáng ấm (`#FAF7F2`), viền đen đậm dứt khoát (`#141210`), bóng đổ cứng lệch phải màu cam cháy (`#E85D2A`).
   - Hệ thanh đo 5 nấc (5-segment matrix bar) thể hiện trọng tâm kỹ năng tức thì.
   - Huy hiệu monospace ngắn gọn (`P2 · PRODUCT`) + nút CTA đậm tương phản cao.
2. **`asset/Horizontal/H1.png` & `asset/Vertical/V1.png`, `V2.png`:**
   - Bố cục trang Bio xoay quanh **Mascot Prinny** (`P0.png` đứng bên trái trên Desktop; `P2.png` đặt trung tâm trên Mobile) bao quanh bởi các khối thông tin dạng thẻ màu pop (Xanh dương nhạt, Vàng ấm, Đỏ san hô) có viền mực đen.
   - Trang Skills (`V2.png`) sử dụng ẩn dụ **đám mây tư duy (Thought Cloud)** phía trên Prinny nằm suy ngẫm (`P1.png`), tạo cá tính cực mạnh của một *Game Product Thinker*.
   - Logotype đậm, phân cấp kích thước táo bạo: **Lê Hải ĐĂNG · DH181**.
3. **`asset/Horizontal/H2.png`, `asset/Vertical/V3.png` & `asset/Malevolent.png`:**
   - Trang Projects kết hợp mascot `P1.png` / `G1.gif` cùng **3–4 video gameplay Elden Ring** nền tối rực rỡ hiệu ứng phép thuật và biểu tượng *Malevolent Shrine* (`Malevolent.png`).
   - Desktop sử dụng bố cục nổi bật dạng tam giác/staggered; Mobile ghép cặp Video + thẻ mô tả gọn gàng.

### 1.2 Nguyên tắc Bảo tồn & Tái diễn giải
- **Bảo tồn:** Nhịp điệu không gian của 4 màn hình (Hero → Bio → Skills → Projects), cá tính Prinny năng động, hệ thẻ màu pop có viền mực sắc nét, thanh điểm 5 vạch từ `JD.png`, và độ kịch tính của video Elden Ring.
- **Tái diễn giải:** Chuyển toàn bộ nét vẽ thô sang hệ thống **3-tier Design Tokens** chuẩn lưới 8dp, đảm bảo WCAG 2.2 AA/AAA contrast, typography có dấu tiếng Việt hoàn hảo, và chuyển đổi mượt giữa chương **Dark Cinematic** (Hero, Projects) và chương **Bright Game-Zine** (Bio, Skills).

---

## 2. 3-Tier Design Tokens

### 2.1 Color System (Dual-Contrast)
| Token | Value | Vai trò | Contrast Check |
| :--- | :--- | :--- | :--- |
| `--bg-dark-canvas` | `#0B0A0F` | Nền Hero Banner & Mod Showcase | Base dark |
| `--bg-dark-surface` | `#16141E` | Bề mặt thẻ Mod / Modal trên nền tối | Elevates over canvas |
| `--bg-dark-elevated` | `#211E2D` | Bề mặt phụ / Code / Metric chip nền tối | Interactive surface |
| `--text-dark-primary` | `#FAF7F2` | Chữ chính trên nền tối | **17.8:1 (AAA)** |
| `--text-dark-secondary` | `#C8C2B8` | Chữ mô tả phụ trên nền tối | **10.6:1 (AAA)** |
| `--bg-light-canvas` | `#F6F1E7` | Nền giấy ấm chương Bio & Skills | Warm paper zine |
| `--bg-light-surface` | `#FFFDF9` | Bề mặt thẻ trắng kem (khớp `JD.png`) | Crisp card |
| `--text-light-primary` | `#141210` | Mực đen chữ chính & viền Neo-Brutalist | **16.7:1 (AAA)** |
| `--text-light-secondary` | `#46403B` | Chữ mô tả phụ trên nền sáng | **9.1:1 (AAA)** |
| `--accent-ember` | `#E85D2A` | Cam đỏ chính (khớp viền `JD.png` & khăn Prinny) | Action / Shadow |
| `--accent-ember-ink` | `#B83E12` | Cam đỏ đậm cho text trên nền sáng | **5.4:1 (AA)** |
| `--accent-prinny` | `#3B3B8C` | Tím xanh Prinny (brand badge & focus ring) | **9.4:1 on light (AAA)** |
| `--accent-gold` | `#EAB308` | Vàng Elden / highlight nền tối | **10.4:1 on dark (AAA)** |
| `--card-sky` | `#DBEAFE` | Nền thẻ Accent 1 (Bio / Education — từ `H1.png`) | `#141210` text **14.3:1** |
| `--card-sun` | `#FEF3C7` | Nền thẻ Accent 2 (Game Literacy / Info — từ `H1/V1`) | `#141210` text **16.2:1** |
| `--card-crimson` | `#FEE2E2` | Nền thẻ Accent 3 (Mod Highlights — từ `H1.png`) | `#141210` text **14.9:1** |

### 2.2 Typography Scale (Vietnamese-First)
- **Display / Headings:** `'Bricolage Grotesque', system-ui, sans-serif` (weights 700, 800 — hình khối mạnh, hỗ trợ đầy đủ dấu tiếng Việt).
- **Body / UI:** `'Plus Jakarta Sans', system-ui, sans-serif` (weights 400, 500, 600, 700 — cực kỳ sắc nét ở kích thước 14–18px).
- **Monospace / Telemetry / JD Tags:** `'JetBrains Mono', monospace` (weights 500, 700 — dùng cho `P2 · PRODUCT`, frame data, ID slot, tỉ lệ balance).

| Role | Desktop (`≥1024px`) | Mobile (`390px`) | Line-height |
| :--- | :--- | :--- | :--- |
| Display Hero / Name | `clamp(2.75rem, 5.5vw, 5rem)` | `2.5rem` | `1.0` |
| Section H2 | `clamp(2rem, 3.6vw, 3.25rem)` | `1.875rem` | `1.1` |
| Card H3 | `1.375rem` (22px) | `1.25rem` (20px) | `1.25` |
| Body | `1rem` (16px) | `0.9375rem` (15px) | `1.6` |
| Tag / HUD Mono | `0.75rem` – `0.8125rem` | `0.75rem` | `1.3` |

### 2.3 Spacing, Borders & Signature Details (8dp Grid)
- **Spacing scale:** `4px / 8px / 16px / 24px / 32px / 48px / 64px / 96px`.
- **Neo-Brutalist Card Posture (Light Sections):** `border: 2.5px solid #141210`, `border-radius: 20px`, `box-shadow: 5px 5px 0 #141210` (hover nâng `-2px, -2px` + shadow `7px 7px 0 #E85D2A`).
- **Forge Card Posture (Dark Sections):** `border: 1.5px solid rgba(250, 247, 242, 0.16)`, `border-radius: 20px`, `box-shadow: 0 20px 48px rgba(0, 0, 0, 0.45)`, hover border `#E85D2A`.
- **Signature 5% Details:**
  1. Con trỏ chuột `mouse.gif` (Hero Prinny pixel-art) chạy theo chuột trên desktop bằng GPU `translate3d`, phình nhẹ khi hover nút/video.
  2. Thẻ **P2 · PRODUCT Fit Matrix** tái hiện đúng 5 thanh ngang từ `JD.png` để nhà tuyển dụng nhận diện sự tương thích ngay lập tức.
  3. **Thought Cloud** SVG sắc nét phía trên Prinny `P1.png` ở trang Skills (không dùng ảnh watermark Canva trong `V2.png`).
  4. Huy hiệu **Malevolent Shrine** (`Malevolent.png`) nổi bật cho dự án Sukuna Domain.

---

## 3. Motion & Accessibility Contract
- Chỉ animate `transform` và `opacity` (GSAP ScrollTrigger + CSS transitions). Tuyệt đối không animate `width`/`height`/`top`/`left`.
- Toàn bộ animation bọc trong `gsap.matchMedia()` kiểm tra `(prefers-reduced-motion: reduce)`.
- Tap targets trên mobile tối thiểu `44×44px`; focus ring rõ ràng `3px solid #E85D2A` với `:focus-visible`.
- Custom cursor tự động tắt trên màn hình cảm ứng (`(pointer: coarse)` / `(hover: none)`).
