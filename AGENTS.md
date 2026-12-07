# AGENTS.md — Mod_Porfolio (DH181 Game Product Intern Portfolio)

Dự án thuộc **DH181 Workspace** và tuân thủ toàn bộ quy tắc tại `../../.agents/rules/`:
- `gate-control-and-safety.md` (40 điều luật Gate, Backup xoay vòng 3 slot, chỉ user được PASS Gate)
- `automatic-agent-and-skill-orchestration.md` (14 nguyên tắc tự động phân vai Agent & Skill)
- `visual-ui-analysis-and-qa.md` (5 viewports bắt buộc, WCAG 2.2 AA, 60fps, reduced-motion)

## Nguyên tắc riêng của dự án
1. **Không bao giờ chỉnh sửa hoặc xóa tài sản gốc** trong `asset/`, `info/`, `video/`, `Guide.txt`. Mọi file phục vụ web đặt trong `public/media/`.
2. **Định vị nội dung:** Ứng tuyển vị trí **P2 · PRODUCT — Game Product Intern** (khớp `info/JD.png`), dùng thực chiến modding Elden Ring làm bằng chứng thực thi.
3. **Song ngữ & Dễ cập nhật:** Mọi thông tin liên hệ (Email, SĐT, GitHub, Portfolio URL) tập trung duy nhất tại `src/data/portfolioConfig.ts`. Toàn bộ copy giao diện song ngữ tại `src/data/i18n.ts`, `src/data/gameLiteracy.ts`, `src/data/projects.ts`.
4. **Ngôn ngữ thiết kế:** Xem `DESIGN.md` và `docs/specs/SPEC.md`.
