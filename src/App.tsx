import { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Heart,
  Languages,
  Mail,
  MapPin,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  ZoomIn,
  ArrowUp,
} from 'lucide-react';

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.15-.02-2.09-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1.01 1.84-2.08 3.78-2.08 4.05 0 4.8 2.66 4.8 6.13V21h-4v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94V21h-4V9Z" />
    </svg>
  );
}

// Assets preserved from original portfolio
import heroBackdrop from './assets/imagenes/hero-backdrop-opt.jpg';
import profilePhoto from './assets/imagenes/361918089_2144145259122188_8352707023203927720_n.jpg';
import hobbiesPhoto from './assets/imagenes/Img.jpg';
import fesAragonLogo from './assets/imagenes/unnamed (1).png';
import afecciImg from './assets/imagenes/afeeci.jpg';
import imfurImg from './assets/imagenes/imfur.png';

import {
  Language,
  ThemeMode,
  PROFILE_CONTACT,
  UI_COPY,
  EXPERIENCE_DATA,
  PROJECTS_DATA,
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { SkillsRoulette } from './components/SkillsRoulette';
import { LightboxModal } from './components/LightboxModal';
import { CursorGlow } from './components/CursorGlow';
import { VideoCvSection } from './components/VideoCvSection';
import { soundEngine } from './utils/soundEngine';
import { initAnalytics, trackEvent } from './utils/analytics';

const PROJECT_IMAGES = {
  imfur: imfurImg,
  afecci: afecciImg,
} as const;

interface LightboxState {
  src: string;
  title: string;
  link?: string;
  linkLabel?: string;
}

function getInitialLang(): Language {
  try {
    const saved = localStorage.getItem('portfolio_lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'es';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('portfolio_theme');
    if (saved === 'dark' || saved === 'color') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => soundEngine.isEnabled());
  const scrollBarRef = useRef<HTMLDivElement | null>(null);

  const t = UI_COPY[lang];

  const handleToggleSound = () => {
    const next = !soundEnabled;
    soundEngine.setEnabled(next);
    setSoundEnabled(next);
  };

  const openLightbox = (next: LightboxState) => {
    soundEngine.playModal(true);
    setLightbox(next);
  };

  const closeLightbox = () => {
    soundEngine.playModal(false);
    setLightbox(null);
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_COPY[lang].docTitle;
    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Initialize privacy-first GA4 & tokenized incoming visit tracking once on load
  useEffect(() => {
    initAnalytics(lang, theme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Global micro-SFX & tokenized GA4 delegate for clicks & downloads (skips SFX on data-sfx="custom")
  useEffect(() => {
    const onGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest<HTMLElement>('a, button, [role="button"]');
      if (!interactive || interactive.hasAttribute('disabled')) return;

      if (interactive.matches('a[download]')) {
        const href = interactive.getAttribute('href') || '';
        const isVideo = href.endsWith('.mp4');
        trackEvent(isVideo ? 'video_cv_download' : 'cv_download', {
          asset_name: href.split('/').pop() || 'unknown',
        });
      } else if (interactive.matches('a[href^="http"]')) {
        const href = interactive.getAttribute('href') || '';
        if (href.includes('oracle.com')) {
          trackEvent('certification_verify', { target_host: 'oracle.com' });
        } else if (href.includes('github.com')) {
          trackEvent('contact_action', { channel: 'github' });
        } else if (href.includes('linkedin.com')) {
          trackEvent('contact_action', { channel: 'linkedin' });
        }
      } else if (interactive.matches('a[href^="mailto:"]')) {
        trackEvent('contact_action', { channel: 'mailto' });
      } else if (interactive.matches('a[href^="tel:"]')) {
        trackEvent('contact_action', { channel: 'phone' });
      }

      if (interactive.dataset.sfx === 'custom') return;

      if (interactive.matches('a[download]')) {
        soundEngine.playDownload();
      } else {
        soundEngine.playClick();
      }
    };

    document.addEventListener('click', onGlobalClick, { passive: true });
    return () => document.removeEventListener('click', onGlobalClick);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateBar = () => {
      rafId = 0;
      if (!scrollBarRef.current) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      scrollBarRef.current.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateBar);
      }
    };

    updateBar();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'skills',
      'experience',
      'projects',
      'certifications',
      'education',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!revealEls.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    soundEngine.playSuccess();
    trackEvent('contact_action', { channel: 'copy_email' });
    try {
      await navigator.clipboard.writeText(PROFILE_CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE_CONTACT.email}`;
    }
  };

  return (
    <div className="site-shell">
      <div className="scroll-progress" aria-hidden="true">
        <div ref={scrollBarRef} className="scroll-progress__bar" />
      </div>

      <CursorGlow theme={theme} />

      <Navbar
        lang={lang}
        theme={theme}
        activeSection={activeSection}
        soundEnabled={soundEnabled}
        onToggleLang={setLang}
        onToggleTheme={setTheme}
        onToggleSound={handleToggleSound}
      />

      <main>
        {/* ================= HERO ================= */}
        <section id="home" className="hero">
          <div className="hero__backdrop" aria-hidden="true">
            <img src={heroBackdrop} alt="" />
            <div className="hero__backdrop-scrim" />
          </div>

          <div className="container hero__grid">
            <div className="hero__content">
              <div className="status-pill">
                <span className="status-pill__dot" aria-hidden="true" />
                <span>{t.hero.availability}</span>
              </div>

              <p className="hero__greeting">{t.hero.greeting}</p>
              <h1 className="hero__title">
                Edgar Delgadillo <span>Cortez</span>
              </h1>
              <h2 className="hero__role">{t.hero.role}</h2>
              <p className="hero__subtitle">{t.hero.subtitle}</p>

              <div className="hero__actions">
                <a href="#video-cv" className="btn btn--primary btn--lg">
                  <Play size={17} fill="currentColor" aria-hidden="true" />
                  <span>{t.hero.ctaVideo}</span>
                </a>
                <a href="#experience" className="btn btn--accent btn--lg">
                  <Briefcase size={17} aria-hidden="true" />
                  <span>{t.hero.ctaPrimary}</span>
                </a>
                <a
                  href={PROFILE_CONTACT.cvPath[lang]}
                  download
                  className="btn btn--ghost btn--lg"
                >
                  <Download size={17} aria-hidden="true" />
                  <span>{t.hero.ctaCv}</span>
                </a>
              </div>

              <div className="hero__meta">
                <a
                  href={PROFILE_CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE_CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <LinkedInIcon size={16} />
                  <span>LinkedIn</span>
                </a>
                <a href={`mailto:${PROFILE_CONTACT.email}`} className="social-pill">
                  <Mail size={16} aria-hidden="true" />
                  <span>{PROFILE_CONTACT.email}</span>
                </a>
                <span className="hero__location">
                  <MapPin size={15} aria-hidden="true" />
                  <span>{t.hero.location}</span>
                </span>
              </div>
            </div>

            <div className="hero__visual">
              <div className="portrait-stage">
                <div className="portrait-frame">
                  <img
                    src={profilePhoto}
                    alt="Edgar Delgadillo Cortez"
                    className="portrait-frame__img"
                  />
                  <div className="portrait-frame__shine" aria-hidden="true" />
                </div>

                <div className="floating-badge floating-badge--top">
                  <div className="floating-badge__icon floating-badge__icon--gold">
                    <Award size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <strong>{t.hero.floatingBadgeTop}</strong>
                    <span>{t.hero.floatingBadgeTopSub}</span>
                  </div>
                </div>

                <div className="floating-badge floating-badge--bottom">
                  <div className="floating-badge__icon floating-badge__icon--cyan">
                    <Sparkles size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <strong>{t.hero.floatingBadgeBottom}</strong>
                    <span>{t.hero.floatingBadgeBottomSub}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="container">
            <div className="metrics-strip">
              {t.metrics.map((m, idx) => (
                <div
                  key={m.label}
                  className="metric-card"
                  data-reveal
                  data-delay={String(idx + 1)}
                >
                  <span className="metric-card__value">{m.value}</span>
                  <span className="metric-card__label">{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= VIDEO CV ================= */}
        <VideoCvSection lang={lang} />

        {/* ================= 01 ABOUT ================= */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="section-eyebrow">{t.about.eyebrow}</span>
              <h2 className="section-title">{t.about.title}</h2>
            </div>

            <div className="about-bento">
              <article className="card about-card about-card--primary" data-reveal data-delay="1">
                <div className="about-card__badge">
                  <Terminal size={16} aria-hidden="true" />
                  <span>{t.about.whoTitle}</span>
                </div>
                <h3 className="about-card__heading">{t.about.whoSubtitle}</h3>
                <p className="about-card__text">{t.about.whoP1}</p>
                <p className="about-card__text">{t.about.whoP2}</p>

                <div className="about-principles">
                  <h4>{t.about.principlesTitle}</h4>
                  <ul>
                    {t.about.principles.map((item) => (
                      <li key={item}>
                        <ShieldCheck size={16} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              <article className="card about-card about-card--hobbies" data-reveal data-delay="2">
                <div className="about-hobbies-media">
                  <img src={hobbiesPhoto} alt={t.about.hobbiesTitle} loading="lazy" decoding="async" />
                  <div className="about-hobbies-media__caption">
                    <Heart size={14} aria-hidden="true" />
                    <span>{t.about.hobbiesSubtitle}</span>
                  </div>
                </div>
                <div className="about-card__body">
                  <h3 className="about-card__heading">{t.about.hobbiesTitle}</h3>
                  <p className="about-card__text">{t.about.hobbiesP1}</p>
                  <p className="about-card__text">
                    {t.about.hobbiesP2Prefix}
                    <strong>IMFUR</strong>
                    {t.about.hobbiesP2Suffix}
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ================= 02 SKILLS ROULETTE ================= */}
        <section id="skills" className="section section--tinted">
          <div className="container">
            <div className="section-header section-header--center" data-reveal>
              <span className="section-eyebrow">{t.skills.eyebrow}</span>
              <h2 className="section-title">{t.skills.title}</h2>
              <p className="section-subtitle">{t.skills.subtitle}</p>
            </div>

            <div data-reveal data-delay="1">
              <SkillsRoulette lang={lang} theme={theme} />
            </div>
          </div>
        </section>

        {/* ================= 03 EXPERIENCE ================= */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="section-eyebrow">{t.experience.eyebrow}</span>
              <h2 className="section-title">{t.experience.title}</h2>
              <p className="section-subtitle">{t.experience.subtitle}</p>
            </div>

            <div className="timeline">
              {EXPERIENCE_DATA.map((exp, index) => {
                const previewSrc = exp.imageKey ? PROJECT_IMAGES[exp.imageKey] : undefined;
                return (
                  <article
                    key={exp.id}
                    className={`timeline-item card ${exp.current ? 'timeline-item--current' : ''}`}
                    data-reveal
                    data-delay={String((index % 3) + 1)}
                  >
                    <div className="timeline-item__marker" aria-hidden="true">
                      <span>{String(index + 1).padStart(2, '0')}</span>
                    </div>

                    <div className="timeline-item__body">
                      <div className="timeline-item__header">
                        <div>
                          <div className="timeline-item__company-row">
                            <h3 className="timeline-item__company">{exp.company}</h3>
                            {exp.current && (
                              <span className="badge badge--live">
                                {t.experience.currentBadge}
                              </span>
                            )}
                          </div>
                          <p className="timeline-item__role">{exp.role[lang]}</p>
                        </div>

                        <div className="timeline-item__meta">
                          <span className="mono">{exp.period[lang]}</span>
                          <span className="timeline-item__location">
                            <MapPin size={13} aria-hidden="true" />
                            {exp.location[lang]}
                          </span>
                        </div>
                      </div>

                      <p className="timeline-item__summary">{exp.summary[lang]}</p>

                      <div className={`timeline-item__content ${previewSrc ? 'has-preview' : ''}`}>
                        <ul className="timeline-item__list">
                          {exp.highlights.map((hl, i) => (
                            <li key={i}>
                              {hl.title && <strong>{hl.title[lang]}: </strong>}
                              <span>{hl.text[lang]}</span>
                            </li>
                          ))}
                        </ul>

                        {previewSrc && (
                          <div className="timeline-preview">
                            <button
                              type="button"
                              data-sfx="custom"
                              className="timeline-preview__btn"
                              onClick={() =>
                                openLightbox({
                                  src: previewSrc,
                                  title: `${exp.company} — ${exp.role[lang]}`,
                                  link: exp.link,
                                  linkLabel: exp.linkLabel?.[lang],
                                })
                              }
                            >
                              <img src={previewSrc} alt={`${exp.company} preview`} loading="lazy" decoding="async" />
                              <span className="timeline-preview__overlay">
                                <ZoomIn size={18} aria-hidden="true" />
                                <span>{t.experience.zoomHint}</span>
                              </span>
                            </button>
                            {exp.link && exp.linkLabel && (
                              <a
                                href={exp.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn--ghost btn--sm timeline-preview__link"
                              >
                                <span>{exp.linkLabel[lang]}</span>
                                <ExternalLink size={14} aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="tag-list">
                        {exp.stack.map((tech) => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 04 PROJECTS ================= */}
        <section id="projects" className="section section--tinted">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="section-eyebrow">{t.projects.eyebrow}</span>
              <h2 className="section-title">{t.projects.title}</h2>
              <p className="section-subtitle">{t.projects.subtitle}</p>
            </div>

            <div className="projects-grid">
              {PROJECTS_DATA.map((project, idx) => {
                const imgSrc = project.imageKey ? PROJECT_IMAGES[project.imageKey] : undefined;
                return (
                  <article
                    key={project.id}
                    className={`card project-card project-card--${project.accent}`}
                    data-reveal
                    data-delay={String((idx % 2) + 1)}
                  >
                    {imgSrc ? (
                      <button
                        type="button"
                        data-sfx="custom"
                        className="project-card__media"
                        onClick={() =>
                          openLightbox({
                            src: imgSrc,
                            title: project.title[lang],
                            link: project.link,
                            linkLabel: project.linkLabel?.[lang],
                          })
                        }
                      >
                        <img src={imgSrc} alt={project.title[lang]} loading="lazy" decoding="async" />
                        <span className="project-card__media-hint">
                          <ZoomIn size={16} aria-hidden="true" />
                          <span>{t.projects.viewPreview}</span>
                        </span>
                      </button>
                    ) : (
                      <div className="project-card__banner" aria-hidden="true">
                        <Code2 size={28} />
                        <span className="mono">{project.stack.slice(0, 3).join(' • ')}</span>
                      </div>
                    )}

                    <div className="project-card__body">
                      <span className="project-card__cat">{project.category[lang]}</span>
                      <h3 className="project-card__title">{project.title[lang]}</h3>
                      <p className="project-card__desc">{project.description[lang]}</p>

                      <div className="tag-list">
                        {project.stack.map((tech) => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      {(project.link || imgSrc) && (
                        <div className="project-card__footer">
                          {project.link && project.linkLabel && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-card__link"
                            >
                              <span>{project.linkLabel[lang]}</span>
                              <ArrowUpRight size={16} aria-hidden="true" />
                            </a>
                          )}
                          {imgSrc && !project.link && (
                            <button
                              type="button"
                              data-sfx="custom"
                              className="project-card__link"
                              onClick={() =>
                                openLightbox({
                                  src: imgSrc,
                                  title: project.title[lang],
                                })
                              }
                            >
                              <span>{t.projects.viewPreview}</span>
                              <ZoomIn size={16} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 05 CERTIFICATIONS ================= */}
        <section id="certifications" className="section">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="section-eyebrow">{t.certifications.eyebrow}</span>
              <h2 className="section-title">{t.certifications.title}</h2>
              <p className="section-subtitle">{t.certifications.subtitle}</p>
            </div>

            <div className="certs-grid">
              {CERTIFICATIONS_DATA.map((cert, idx) => (
                <article
                  key={cert.id}
                  className={`card cert-card cert-card--${cert.accent}`}
                  data-reveal
                  data-delay={String(idx + 1)}
                >
                  <div className="cert-card__top">
                    <div className="oracle-emblem">
                      <span className="oracle-emblem__issuer">ORACLE</span>
                      <strong>{cert.badgeTrack}</strong>
                      <small>{cert.badgeLevel}</small>
                    </div>
                    <Award size={22} className="cert-card__icon" aria-hidden="true" />
                  </div>

                  <h3 className="cert-card__title">{cert.title}</h3>
                  <p className="cert-card__exp mono">
                    {t.certifications.expiresLabel}: {cert.expiration[lang]}
                  </p>

                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ghost btn--sm cert-card__btn"
                  >
                    <span>{t.certifications.verifyButton}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 06 EDUCATION & LANGUAGES ================= */}
        <section id="education" className="section section--tinted">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="section-eyebrow">{t.education.eyebrow}</span>
              <h2 className="section-title">{t.education.title}</h2>
              <p className="section-subtitle">{t.education.subtitle}</p>
            </div>

            <div className="education-layout">
              <div className="education-list">
                {EDUCATION_DATA.map((edu, idx) => (
                  <article
                    key={edu.id}
                    className="card edu-card"
                    data-reveal
                    data-delay={String(idx + 1)}
                  >
                    <div className="edu-card__icon">
                      <GraduationCap size={20} aria-hidden="true" />
                    </div>
                    <div className="edu-card__body">
                      <div className="edu-card__top">
                        <span className="edu-card__badge">{edu.badge[lang]}</span>
                        <span className="mono edu-card__period">{edu.period[lang]}</span>
                      </div>
                      <h3 className="edu-card__degree">{edu.degree[lang]}</h3>
                      <p className="edu-card__institution">{edu.institution}</p>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="education-aside" data-reveal data-delay="2">
                <div className="card unam-card">
                  <div className="unam-card__emblem">
                    <img src={fesAragonLogo} alt="FES Aragón UNAM" loading="lazy" decoding="async" />
                  </div>
                  <div>
                    <h3>FES Aragón • UNAM</h3>
                    <p>
                      {lang === 'es'
                        ? 'Universidad Nacional Autónoma de México — Ingeniería en Computación'
                        : 'National Autonomous University of Mexico — Computer Engineering'}
                    </p>
                  </div>
                </div>

                <div className="card languages-card">
                  <div className="languages-card__header">
                    <Languages size={18} aria-hidden="true" />
                    <h3>{t.education.languagesTitle}</h3>
                  </div>

                  <div className="lang-meter">
                    <div className="lang-meter__row">
                      <strong>{t.education.spanish}</strong>
                      <span>{t.education.spanishLevel}</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill progress-fill--primary" style={{ width: '100%' }} />
                    </div>
                  </div>

                  <div className="lang-meter">
                    <div className="lang-meter__row">
                      <strong>{t.education.english}</strong>
                      <span>{t.education.englishLevel}</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill progress-fill--accent" style={{ width: '90%' }} />
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ================= 07 CONTACT ================= */}
        <section id="contact" className="section">
          <div className="container">
            <div className="card contact-panel" data-reveal>
              <div className="contact-panel__intro">
                <span className="section-eyebrow">{t.contact.eyebrow}</span>
                <h2 className="section-title">{t.contact.title}</h2>
                <p className="section-subtitle">{t.contact.subtitle}</p>

                <div className="contact-panel__actions">
                  <a
                    href={`mailto:${PROFILE_CONTACT.email}`}
                    className="btn btn--primary btn--lg"
                  >
                    <Mail size={17} aria-hidden="true" />
                    <span>{t.contact.sendEmail}</span>
                  </a>
                  <button
                    type="button"
                    data-sfx="custom"
                    className="btn btn--ghost btn--lg"
                    onClick={handleCopyEmail}
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={17} aria-hidden="true" />
                        <span>{t.contact.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={17} aria-hidden="true" />
                        <span>{t.contact.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="contact-cv-downloads">
                  <a
                    href={PROFILE_CONTACT.cvPath.es}
                    download
                    className="btn btn--soft btn--sm"
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>{t.contact.downloadEs}</span>
                  </a>
                  <a
                    href={PROFILE_CONTACT.cvPath.en}
                    download
                    className="btn btn--soft btn--sm"
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>{t.contact.downloadEn}</span>
                  </a>
                </div>
              </div>

              <div className="contact-cards">
                <a href={`mailto:${PROFILE_CONTACT.email}`} className="contact-item">
                  <span className="contact-item__icon">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <small>{t.contact.emailLabel}</small>
                    <strong>{PROFILE_CONTACT.email}</strong>
                  </div>
                </a>

                <a href={PROFILE_CONTACT.phoneHref} className="contact-item">
                  <span className="contact-item__icon">
                    <Phone size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <small>{t.contact.phoneLabel}</small>
                    <strong>{PROFILE_CONTACT.phone}</strong>
                  </div>
                </a>

                <a
                  href={PROFILE_CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-item__icon">
                    <LinkedInIcon size={18} />
                  </span>
                  <div>
                    <small>LinkedIn</small>
                    <strong>{PROFILE_CONTACT.linkedinDisplay}</strong>
                  </div>
                </a>

                <a
                  href={PROFILE_CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-item__icon">
                    <GitHubIcon size={18} />
                  </span>
                  <div>
                    <small>GitHub</small>
                    <strong>{PROFILE_CONTACT.githubDisplay}</strong>
                  </div>
                </a>

                <div className="contact-item contact-item--static">
                  <span className="contact-item__icon">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <small>{t.contact.locationLabel}</small>
                    <strong>{t.contact.locationValue}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <a href="#home" className="footer__top">
            <span>{t.footer.backToTop}</span>
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </footer>

      {lightbox && (
        <LightboxModal
          src={lightbox.src}
          title={lightbox.title}
          link={lightbox.link}
          linkLabel={lightbox.linkLabel}
          onClose={closeLightbox}
        />
      )}
    </div>
  );
}
