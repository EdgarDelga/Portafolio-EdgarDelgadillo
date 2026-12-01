import { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';

interface LightboxModalProps {
  src: string;
  title: string;
  link?: string;
  linkLabel?: string;
  onClose: () => void;
}

export function LightboxModal({
  src,
  title,
  link,
  linkLabel,
  onClose,
}: LightboxModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div className="lightbox__panel" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox__header">
          <h3>{title}</h3>
          <div className="lightbox__actions">
            {link && linkLabel && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                <span>{linkLabel}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              data-sfx="custom"
              className="btn btn--ghost btn--icon"
              onClick={onClose}
              aria-label="Close preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="lightbox__body">
          <img src={src} alt={title} />
        </div>
      </div>
    </div>
  );
}
