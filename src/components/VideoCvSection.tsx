import { useEffect, useRef, useState } from 'react';
import { Download, Film, Play } from 'lucide-react';
import { Language, PROFILE_CONTACT, UI_COPY } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';
import { trackEvent } from '../utils/analytics';

interface VideoCvSectionProps {
  lang: Language;
}

export function VideoCvSection({ lang }: VideoCvSectionProps) {
  const [videoLang, setVideoLang] = useState<Language>(lang);
  const [started, setStarted] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const t = UI_COPY[lang].videoCv;

  // Keep video language synced when user changes site language
  useEffect(() => {
    setVideoLang(lang);
    setStarted(false);
  }, [lang]);

  const videoSrc = PROFILE_CONTACT.videoPath[videoLang];

  const handlePlayOverlay = () => {
    soundEngine.playModal(true);
    trackEvent('video_cv_play', { video_lang: videoLang });
    setStarted(true);
    window.requestAnimationFrame(() => {
      if (videoRef.current) {
        void videoRef.current.play();
      }
    });
  };

  const handleSwitchVideoLang = (next: Language) => {
    if (next === videoLang) return;
    soundEngine.playToggle(next === 'en');
    trackEvent('video_cv_lang_switch', { video_lang: next });
    setVideoLang(next);
    setStarted(false);
  };

  return (
    <section id="video-cv" className="section section--tinted">
      <div className="container">
        <div className="section-header section-header--center" data-reveal>
          <span className="section-eyebrow">{t.eyebrow}</span>
          <h2 className="section-title">{t.title}</h2>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="card video-cv-card" data-reveal data-delay="1">
          <div className="video-cv-card__bar">
            <div className="video-cv-card__meta">
              <Film size={17} aria-hidden="true" />
              <span className="mono">
                {videoLang === 'es' ? 'CV_EdgarDelgadillo_ES.mp4' : 'CV_EdgarDelgadillo_EN.mp4'}
              </span>
            </div>

            <div className="video-cv-card__actions">
              <div className="segmented-control" role="group" aria-label="Video language">
                <button
                  type="button"
                  data-sfx="custom"
                  className={`segmented-control__btn ${videoLang === 'es' ? 'is-active' : ''}`}
                  onClick={() => handleSwitchVideoLang('es')}
                  aria-pressed={videoLang === 'es'}
                >
                  {t.esTab}
                </button>
                <button
                  type="button"
                  data-sfx="custom"
                  className={`segmented-control__btn ${videoLang === 'en' ? 'is-active' : ''}`}
                  onClick={() => handleSwitchVideoLang('en')}
                  aria-pressed={videoLang === 'en'}
                >
                  {t.enTab}
                </button>
              </div>

              <a href={videoSrc} download className="btn btn--soft btn--sm">
                <Download size={14} aria-hidden="true" />
                <span>{t.downloadLabel}</span>
              </a>
            </div>
          </div>

          <div className="video-cv-stage">
            <video
              key={videoSrc}
              ref={videoRef}
              className="video-cv-player"
              src={videoSrc}
              poster={PROFILE_CONTACT.videoPoster}
              controls={started}
              playsInline
              preload="metadata"
              onPlay={() => setStarted(true)}
            />

            {!started && (
              <button
                type="button"
                data-sfx="custom"
                className="video-cv-overlay"
                onClick={handlePlayOverlay}
                aria-label={t.playLabel}
              >
                <span className="video-cv-play-btn">
                  <Play size={30} fill="currentColor" aria-hidden="true" />
                </span>
                <span className="video-cv-overlay-label">{t.playLabel}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
