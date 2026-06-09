import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage.jsx';

const LABELS = {
  en: { close: 'Close', prev: 'Previous image', next: 'Next image', counter: (i, n) => `${i + 1} / ${n}` },
  pt: { close: 'Fechar', prev: 'Imagem anterior', next: 'Próxima imagem', counter: (i, n) => `${i + 1} / ${n}` },
};

/**
 * Lightbox, full-viewport image viewer for galleries.
 *  - Keyboard: ←/→ to navigate, Esc to close
 *  - Touch: horizontal swipe to navigate
 *  - Click outside the image to close
 *  - Image counter, next/prev buttons, close button
 *
 * Controlled component: parent owns `openIndex` (null = closed) and
 * passes images array. onClose / onNavigate update parent state.
 */
export default function Lightbox({ images, openIndex, onClose, onNavigate }) {
  const isOpen = openIndex != null;
  const { lang } = useLanguage();
  const labels = LABELS[lang] || LABELS.en;
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const [animKey, setAnimKey] = useState(0);

  const goPrev = useCallback(() => {
    if (openIndex == null) return;
    const next = (openIndex - 1 + images.length) % images.length;
    onNavigate(next);
  }, [openIndex, images.length, onNavigate]);

  const goNext = useCallback(() => {
    if (openIndex == null) return;
    const next = (openIndex + 1) % images.length;
    onNavigate(next);
  }, [openIndex, images.length, onNavigate]);

  // Trigger a small fade/slide animation key change on navigation.
  useEffect(() => {
    if (openIndex != null) setAnimKey((k) => k + 1);
  }, [openIndex]);

  // Keyboard handling and body scroll lock.
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, goPrev, goNext]);

  if (!isOpen) return null;

  const current = images[openIndex];

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touchStartX.current = t.clientX;
    touchStartY.current = t.clientY;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current == null) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX.current;
    const dy = t.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    // Horizontal swipe wins only if it's clearly horizontal and meaningful.
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) goPrev();
      else goNext();
    }
  };

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || labels.counter(openIndex, images.length)}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox__close"
        aria-label={labels.close}
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      <div className="lightbox__counter" aria-live="polite">
        {labels.counter(openIndex, images.length)}
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            aria-label={labels.prev}
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M15 5 L8 12 L15 19" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            aria-label={labels.next}
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M9 5 L16 12 L9 19" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </>
      )}

      <div
        className="lightbox__stage"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <figure key={animKey} className="lightbox__figure">
          <img
            src={current.src}
            alt={current.alt || ''}
            className="lightbox__image"
            draggable={false}
          />
          {current.alt && <figcaption className="lightbox__caption">{current.alt}</figcaption>}
        </figure>
      </div>
    </div>
  );
}
