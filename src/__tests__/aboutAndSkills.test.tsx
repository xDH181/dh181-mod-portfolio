import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { LanguageProvider } from '../hooks/useLanguage';

describe('Gate 3 — Page 2 About, JD Fit Matrix & 11-Genre Atlas', () => {
  it('renders identity, real contact details, JD 5-bar fit matrix, and switches genres interactively', async () => {
    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    });

    render(
      <LanguageProvider>
        <AboutSection />
      </LanguageProvider>,
    );

    expect(screen.getByText('haidangforworks@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('0779731932')).toBeInTheDocument();
    expect(screen.getByText('Toán & Logic')).toBeInTheDocument();

    // All 11 genres appear as interactive tabs
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(11);

    // Default active tab is Action RPG -> Elden Ring visible inside tabpanel
    const tabpanel = screen.getByRole('tabpanel');
    expect(within(tabpanel).getByText('Elden Ring')).toBeInTheDocument();

    // Clicking Board Game switches the spotlight panel cleanly
    const boardGameTab = screen.getByRole('tab', { name: /Board Game/i });
    fireEvent.click(boardGameTab);
    expect(boardGameTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Coup')).toBeInTheDocument();
    expect(screen.getByText('Exploding Kittens')).toBeInTheDocument();

    // Clicking Copy Email triggers clipboard cleanly inside act
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /haidangforworks@gmail\.com/i }));
    });
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('haidangforworks@gmail.com');
  });
});

describe('Gate 3 — Page 2.1 Thought-Cloud Skills & Filterable Toolkit', () => {
  it('renders all core skills, languages, and filters tools by category cleanly', () => {
    render(
      <LanguageProvider>
        <SkillsSection />
      </LanguageProvider>,
    );

    expect(screen.getByText('CORE CAPABILITIES')).toBeInTheDocument();
    expect(screen.getByText('Smithbox')).toBeInTheDocument();
    expect(screen.getByText('Excel / Sheets')).toBeInTheDocument();
    expect(screen.getByText('Lua')).toBeInTheDocument();
    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(screen.getByText('Java')).toBeInTheDocument();

    // Filter to Modding tools only
    fireEvent.click(screen.getByRole('button', { name: 'Modding' }));
    expect(screen.getByText('Smithbox')).toBeInTheDocument();
    expect(screen.getByText('DSAnimationStudio')).toBeInTheDocument();
    expect(screen.getByText('WitchyBND')).toBeInTheDocument();
    expect(screen.queryByText('Excel / Sheets')).not.toBeInTheDocument();
  });
});
