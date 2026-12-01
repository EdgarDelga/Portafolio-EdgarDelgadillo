import { useState, useEffect } from 'react';
import {
  Moon,
  Palette,
  Download,
  Menu,
  X,
  Globe,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  Language,
  ThemeMode,
  PROFILE_CONTACT,
  UI_COPY,
} from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface NavbarProps {
  lang: Language;
  theme: ThemeMode;
  activeSection: string;
  soundEnabled: boolean;
  onToggleLang: (next: Language) => void;
  onToggleTheme: (next: ThemeMode) => void;
  onToggleSound: () => void;
}

const NAV_ITEMS = [
  { id: 'about', key: 'about' },
  { id: 'skills', key: 'skills' },
  { id: 'experience', key: 'experience' },
  { id: 'projects', key: 'projects' },
  { id: 'certifications', key: 'certifications' },
  { id: 'education', key: 'education' },
  { id: 'contact', key: 'contact' },
] as const;

export function Navbar({
  lang,
  theme,
  activeSection,
  soundEnabled,
  onToggleLang,
  onToggleTheme,
  onToggleSound,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = UI_COPY[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const cvHref = PROFILE_CONTACT.cvPath[lang];

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label="Edgar Delgadillo Cortez — Home">
          <span className="navbar__monogram">ED</span>
          <span className="navbar__brand-text">
            <strong>Edgar Delgadillo</strong>
            <small>AI &amp; Full-Stack</small>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`navbar__link ${activeSection === item.id ? 'navbar__link--active' : ''}`}
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="navbar__controls">
          <button
            type="button"
            className={`navbar__sound-btn ${soundEnabled ? 'is-on' : ''}`}
            onClick={onToggleSound}
            data-sfx="custom"
            aria-label={
              lang === 'es'
                ? soundEnabled
                  ? 'Silenciar sonidos'
                  : 'Activar sonidos'
                : soundEnabled
                  ? 'Mute sounds'
                  : 'Enable sounds'
            }
            title={
              lang === 'es'
                ? soundEnabled
                  ? 'Sonidos activados'
                  : 'Sonidos silenciados'
                : soundEnabled
                  ? 'Sound effects on'
                  : 'Sound effects muted'
            }
          >
            {soundEnabled ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
          </button>

          <div className="segmented-control" role="group" aria-label="Language switch">
            <Globe size={14} className="segmented-control__icon" aria-hidden="true" />
            <button
              type="button"
              data-sfx="custom"
              className={`segmented-control__btn ${lang === 'es' ? 'is-active' : ''}`}
              onClick={() => {
                if (lang !== 'es') soundEngine.playToggle(false);
                onToggleLang('es');
              }}
              aria-pressed={lang === 'es'}
            >
              ES
            </button>
            <button
              type="button"
              data-sfx="custom"
              className={`segmented-control__btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => {
                if (lang !== 'en') soundEngine.playToggle(true);
                onToggleLang('en');
              }}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <div className="segmented-control" role="group" aria-label="Theme mode switch">
            <button
              type="button"
              data-sfx="custom"
              className={`segmented-control__btn segmented-control__btn--theme ${theme === 'dark' ? 'is-active' : ''}`}
              onClick={() => {
                if (theme !== 'dark') soundEngine.playToggle(false);
                onToggleTheme('dark');
              }}
              aria-pressed={theme === 'dark'}
              title={t.theme.switchToDark}
            >
              <Moon size={14} aria-hidden="true" />
              <span>{t.theme.dark}</span>
            </button>
            <button
              type="button"
              data-sfx="custom"
              className={`segmented-control__btn segmented-control__btn--theme ${theme === 'color' ? 'is-active' : ''}`}
              onClick={() => {
                if (theme !== 'color') soundEngine.playToggle(true);
                onToggleTheme('color');
              }}
              aria-pressed={theme === 'color'}
              title={t.theme.switchToColor}
            >
              <Palette size={14} aria-hidden="true" />
              <span>{t.theme.color}</span>
            </button>
          </div>

          <a
            href={cvHref}
            download
            className="btn btn--primary btn--sm navbar__cv-btn"
          >
            <Download size={14} aria-hidden="true" />
            <span>{t.nav.downloadCv}</span>
          </a>

          <button
            type="button"
            className="navbar__mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar__drawer">
          <nav className="navbar__drawer-links" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`navbar__drawer-link ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="navbar__drawer-footer">
            <a
              href={cvHref}
              download
              className="btn btn--primary btn--full"
              onClick={() => setMobileOpen(false)}
            >
              <Download size={16} aria-hidden="true" />
              <span>{t.nav.downloadCv} ({lang.toUpperCase()})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
