import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';
import { App } from '../App';
import { LanguageProvider } from '../hooks/useLanguage';
import { GAME_LITERACY_GENRES, CORE_SKILLS, TOOLKIT_ITEMS, LANGUAGE_SKILLS } from '../data/gameLiteracy';
import { FLAGSHIP_PROJECTS, MOD_VAULT_CLIPS, getClipById } from '../data/projects';
import { JD_ROLE_FIT_BARS, MEDIA_PATHS, PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { DICTIONARY } from '../data/i18n';

const PUBLIC_DIR = resolve(process.cwd(), 'public');

describe('DH181 Portfolio Data Integrity', () => {
  it('ensures every referenced media asset exists on disk inside public/', () => {
    for (const relPath of Object.values(MEDIA_PATHS)) {
      const fullPath = resolve(PUBLIC_DIR, relPath.replace(/^\//, ''));
      expect(existsSync(fullPath), `Missing asset: ${relPath}`).toBe(true);
    }

    for (const clip of MOD_VAULT_CLIPS) {
      const videoPath = resolve(PUBLIC_DIR, clip.videoSrc.replace(/^\//, ''));
      const posterPath = resolve(PUBLIC_DIR, clip.posterSrc.replace(/^\//, ''));
      expect(existsSync(videoPath), `Missing video: ${clip.videoSrc}`).toBe(true);
      expect(existsSync(posterPath), `Missing poster: ${clip.posterSrc}`).toBe(true);
    }
  });
  it('covers all 11 game genres from porfolioInfo.txt with bilingual product lenses', () => {
    expect(GAME_LITERACY_GENRES).toHaveLength(11);
    for (const entry of GAME_LITERACY_GENRES) {
      expect(entry.games.length).toBeGreaterThan(0);
      expect(entry.productLens.vi.trim().length).toBeGreaterThan(20);
      expect(entry.productLens.en.trim().length).toBeGreaterThan(20);
    }
  });

  it('registers all 9 mod vault clips and valid flagship references', () => {
    expect(MOD_VAULT_CLIPS).toHaveLength(9);
    expect(FLAGSHIP_PROJECTS).toHaveLength(4);

    for (const project of FLAGSHIP_PROJECTS) {
      const primary = getClipById(project.primaryClipId);
      expect(primary.videoSrc).toMatch(/^\/media\/videos\/.+\.mp4$/);
      expect(primary.posterSrc).toMatch(/^\/media\/posters\/.+\.jpg$/);

      for (const clipId of project.relatedClipIds) {
        expect(() => getClipById(clipId)).not.toThrow();
      }
    }
  });

  it('defines valid JD role fit scores, core skills, tools, languages, and media paths', () => {
    expect(PORTFOLIO_CONFIG.roleCode).toContain('PRODUCT');
    expect(JD_ROLE_FIT_BARS.length).toBeGreaterThanOrEqual(4);
    for (const bar of JD_ROLE_FIT_BARS) {
      expect(bar.score).toBeGreaterThanOrEqual(1);
      expect(bar.score).toBeLessThanOrEqual(5);
    }
    expect(CORE_SKILLS.length).toBeGreaterThanOrEqual(6);
    expect(TOOLKIT_ITEMS.length).toBeGreaterThanOrEqual(7);
    expect(LANGUAGE_SKILLS.map((l) => l.name)).toEqual(['Lua', 'Python', 'Java']);
    expect(MEDIA_PATHS.prinnyCursorGif).toBe('/media/images/mouse.gif');
  });

  it('provides matching Vietnamese and English dictionary keys', () => {
    expect(Object.keys(DICTIONARY.vi)).toEqual(Object.keys(DICTIONARY.en));
  });
});

describe('Gate 1 Foundation Shell', () => {
  it('renders candidate identity and toggles VN/EN language cleanly', () => {
    render(
      <LanguageProvider>
        <App />
      </LanguageProvider>,
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Lê Hải Đăng');

    const toggleBtn = screen.getByRole('button', {
      name: /Chuyển sang Tiếng Anh/i,
      hidden: true,
    });
    fireEvent.click(toggleBtn);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Le Hai Dang');
  });
});
