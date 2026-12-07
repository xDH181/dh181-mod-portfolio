# PRODUCT DISCOVERY BRIEF: DH181 — Game Product Intern Portfolio (`Mod_Porfolio`)

> **Vai trò thực hiện:** Agent BA (Business Analyst & Product Discovery)  
> **Trạng thái:** APPROVED & READY FOR ARCHITECT  
> **Ngày tạo:** 2026-12-07

---

## 1. Tuyên Bố Vấn Đề (Problem Statement)
Ứng viên **Lê Hải Đăng (DH181)** — sinh viên năm cuối ngành Khoa học Máy tính, Đại học Tôn Đức Thắng — cần một **Web Portfolio tương tác ấn tượng** để ứng tuyển vị trí **P2 · PRODUCT — Game Product Intern** (*"Quyết định build gì, và vì sao"*).

Hầu hết hồ sơ thực tập Game Product chỉ dừng ở CV chữ hoặc slide Google Docs khô khan, chưa chứng minh trực quan được cả 3 trụ cột mà nhà tuyển dụng yêu cầu trong `info/JD.png`:
1. **Tư duy Toán, Logic & Phân tích hệ thống game** (system map, core loop, balance, xác suất/kỳ vọng).
2. **Nền tảng chơi đa dạng 11 thể loại game** và khả năng giải thích *"vì sao một game hay hoặc dở"*.
3. **Bằng chứng "tự làm ra một thứ không ai giao"** — thực chiến modding *Elden Ring* (merge mega modpack giải quyết trùng ID slot, tạo phép *Into Shadow* tái tổ hợp hoạt ảnh thành cơ chế mới, thiết kế moveset hoàn chỉnh với VFX/SFX/hitbox, domain *Malevolent Shrine*, v.v.).

## 2. Mục Tiêu & Tiêu Chí Thành Công (Goals & Success Metrics)
- **Mục tiêu 1 — Gây ấn tượng ngay 5 giây đầu:** Trang 1 Hero Banner tự động phát lặp video gameplay (`HeroClip.mp4` trên PC/Laptop, `banner.mp4` trên Mobile), chỉ dừng khi người dùng cuộn hoàn toàn sang trang tiếp theo.
- **Mục tiêu 2 — Đánh trúng 100% tiêu chí JD Game Product Intern:** Trình bày rõ năng lực Toán/Logic, Game Analysis, Balance/Economy, Game Literacy (11 thể loại kèm góc nhìn Product), và bằng chứng Mod thực chiến có breakdown theo tư duy Product (*Problem → Core Mechanic → Balance/Hitbox → Technical Execution*).
- **Mục tiêu 3 — Cá tính riêng không hòa lẫn:** Kết hợp bản sắc mascot **Prinny (Disgaea)** vui nhộn (`P0`, `P1`, `P2`, `G1.gif`, con trỏ chuột `mouse.gif`) với phong cách **Dual-Contrast** (Hero tối điện ảnh → Bio & Skills Neo-Brutalist Comic Pop sáng khớp tinh thần `JD.png` & `H1/V1` → Mod Showcase tương phản cao).
- **Mục tiêu 4 — Hiệu năng & Đa thiết bị chuẩn chỉnh:**
  - Chuyển trang cuộn mượt 60fps, hỗ trợ `prefers-reduced-motion`.
  - Responsive hoàn chỉnh trên 5 viewport (`390×844`, `768×1024`, `1280×720`, `1440×900`, `1920×1080`).
  - Hỗ trợ **Song ngữ Việt / Anh (VN / EN toggle)** và tách file cấu hình liên hệ dễ cập nhật.
  - Sẵn sàng deploy miễn phí trên Vercel / Cloudflare Pages nhờ tối ưu hóa dung lượng video bản copy (giữ nguyên toàn bộ file gốc).

## 3. Chân Dung Người Dùng (Target Personas)
1. **Game Product Lead / Hiring Manager (Desktop 1280px–1920px):** Quét nhanh portfolio trong 2–3 phút, cần thấy ngay độ "ngầu" ở Hero, sự khớp với JD (Toán/Logic/Phân tích/Game Literacy), và có thể bấm xem sâu Case Study bản mod nếu ấn tượng.
2. **HR / Recruiter (Mobile 390px & Laptop 1280px):** Xem qua link từ CV/Zalo/LinkedIn trên điện thoại hoặc laptop, cần đọc thông tin cá nhân rõ ràng, nút copy Email / mở GitHub nhanh chóng, tải trang nhanh không giật lag.

## 4. Phạm Vi Tính Năng (Feature Scope)

### In-Scope (Bắt buộc cho MVP — chia thành 4 Gate)
- [ ] **Gate 1 — Foundation & Media Pipeline:** Thiết kế hệ thống (`DESIGN.md`, `SPEC.md`), khởi tạo dự án Vite + React + TypeScript + Tailwind + GSAP độc lập, tối ưu bản copy media vào `public/media/` (giữ nguyên gốc), cấu hình song ngữ `i18n.ts` & file liên hệ `portfolioConfig.ts`.
- [ ] **Gate 2 — Page 1 Hero Banner, Custom Cursor & Smooth Navigation:** Hero full-bleed responsive (`hero-desktop.mp4` / `hero-mobile.mp4`) auto-loop + tự pause khi ra khỏi khung nhìn 100%, con trỏ chuột `mouse.gif` trên desktop, thanh điều hướng nổi gọn + nút VN/EN, cơ chế cuộn chuyển trang mượt.
- [ ] **Gate 3 — Page 2 (Bio & Game Literacy) + Page 2.1 (Skills & Toolkit):** Bố cục cảm hứng `H1.png`/`V1.png`/`V2.png` + ngôn ngữ thẻ Neo-Brutalist `JD.png`; khối nhận diện Lê Hải Đăng (DH181) + Hero Prinny `P0.png`; ma trận khớp JD 5 vạch; bản đồ tương tác **11 thể loại game đã chơi** kèm Product Takeaway; trang Skills với đám mây tư duy / Prinny `P1.png` + `G1.gif`.
- [ ] **Gate 4 — Page 3 Mod Showcase, 9-Clip Vault, Contact Footer & 5-Viewport Visual QA:** 4 dự án Mod tiêu biểu (kèm modal Game Product Breakdown & video player), thư viện mở rộng xem đủ **9 clip mod** lazy-load, footer liên hệ chuẩn, và kiểm định trực quan toàn diện trên trình duyệt thực (`ui-test`, `ui-ux-audit`, `visual-parity`).

### Out-of-Scope (Không làm trong MVP)
- Hệ thống CMS/Backend hoặc database động (mọi nội dung quản lý qua file TypeScript config sạch).
- Form gửi email qua server riêng (thay bằng Copy Email 1 chạm + `mailto:` + liên kết trực tiếp để đảm bảo 0 lỗi hạ tầng).
- Chỉnh sửa hoặc xóa các tệp tài nguyên gốc trong `asset/`, `info/`, `video/`, `Guide.txt`.

## 5. Ràng Buộc & Yêu Cầu Phi Chức Năng
- **Nền tảng:** Static Web SPA (Vite + React 19 + TypeScript + Tailwind CSS v4 + GSAP 3), deploy zero-cost trên Vercel / Cloudflare Pages.
- **Bảo toàn tài sản gốc:** Giữ nguyên 100% file trong `asset/`, `info/`, `video/`, `Guide.txt`. Mọi file nén chỉ xuất sang `public/media/`.
- **Accessibility & Motion Safety:** Đạt chuẩn WCAG 2.2 AA (contrast ≥ 4.5:1), tap target mobile ≥ 44×44px, tôn trọng `prefers-reduced-motion`, ẩn custom cursor trên thiết bị cảm ứng (`pointer: coarse`).

## 6. Trạng Thái Bàn Giao
- **Readiness Verdict:** `READY FOR ARCHITECT`
- **Bàn giao tới:** **Agent A (Architect)** để phân tích thị giác từ ảnh mẫu (`image-to-code`), lập `DESIGN.md`, `docs/specs/SPEC.md` và kế hoạch triển khai 4 Gate.
