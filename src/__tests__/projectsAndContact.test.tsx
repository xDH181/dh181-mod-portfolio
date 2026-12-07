import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ProjectsSection } from '../components/ProjectsSection';
import { ContactFooter } from '../components/ContactFooter';
import { LanguageProvider } from '../hooks/useLanguage';

describe('Gate 4 — Page 3 Mod Projects Showcase, Breakdown Modal & 9-Clip Vault', () => {
  it('renders all 4 flagship mod projects, opens case study modal with clip switcher, and closes on Escape', () => {
    render(
      <LanguageProvider>
        <ProjectsSection />
      </LanguageProvider>,
    );

    expect(screen.getByText('Malevolent Shrine — Sukuna Domain')).toBeInTheDocument();
    expect(screen.getByText('Into Shadow & Shadow Clone')).toBeInTheDocument();
    expect(screen.getByText('Gate of Babylon & Custom Moveset')).toBeInTheDocument();
    expect(screen.getByText('Merge Mega Modpack Elden Ring')).toBeInTheDocument();

    // Open Malevolent Shrine Case Study modal
    const ctaButtons = screen.getAllByRole('button', {
      name: /Xem Product Breakdown & Video/i,
    });
    fireEvent.click(ctaButtons[0]);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText(/Bài toán & Mục tiêu/i)).toBeInTheDocument();
    expect(screen.getByText(/Thiết kế Cơ chế & Trải nghiệm/i)).toBeInTheDocument();
    expect(screen.getByText(/Cân bằng, Hitbox & Cảm giác đánh/i)).toBeInTheDocument();
    expect(screen.getByText(/Hiện thực hóa Kỹ thuật/i)).toBeInTheDocument();

    // Switch between related clips inside modal (v2 -> v1 Prototype)
    const v1Btn = screen.getByRole('button', { name: /Malevolent Shrine v1 — Prototype/i });
    fireEvent.click(v1Btn);

    // Close modal with Escape
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('expands the 9-Clip Mod Vault and filters accurately by category', () => {
    render(
      <LanguageProvider>
        <ProjectsSection />
      </LanguageProvider>,
    );

    const toggleVaultBtn = screen.getByRole('button', { name: /Mở kho đủ 9 clip/i });
    fireEvent.click(toggleVaultBtn);

    expect(screen.getByText(/Malevolent Shrine v2 — Mở Lãnh Địa/i)).toBeInTheDocument();
    expect(screen.getByText(/DSAnimationStudio — Kiểm Thử Timeline TAE/i)).toBeInTheDocument();

    // Filter to Tooling / DSA -> only 1 clip shown
    fireEvent.click(screen.getByRole('button', { name: 'Tooling / DSA' }));
    expect(screen.getByText(/DSAnimationStudio — Kiểm Thử Timeline TAE/i)).toBeInTheDocument();
    expect(screen.queryByText(/Malevolent Shrine v2 — Mở Lãnh Địa/i)).not.toBeInTheDocument();
  });
});

describe('Gate 4 — Contact Footer', () => {
  it('renders real contact info, copies email cleanly, and navigates back to hero', async () => {
    const onNavigate = vi.fn();
    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    });

    render(
      <LanguageProvider>
        <ContactFooter onNavigate={onNavigate} />
      </LanguageProvider>,
    );

    expect(screen.getByText('haidangforworks@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('0779731932')).toBeInTheDocument();
    expect(screen.getByText('github.com/xDH181')).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /haidangforworks@gmail\.com/i }));
    });
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('haidangforworks@gmail.com');

    fireEvent.click(screen.getByRole('button', { name: /Về đầu trang/i }));
    expect(onNavigate).toHaveBeenCalledWith('hero');
  });
});
