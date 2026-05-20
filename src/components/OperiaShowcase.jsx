import { useLanguage } from '../hooks/useLanguage.jsx';
import { OPERIA_IMAGES } from '../content/caseOperia.js';

const ALT = {
  en: 'Operia desktop and mobile product screens',
  pt: 'Ecrãs desktop e mobile da Operia',
};

/**
 * OperiaShowcase — image-only composition for the Operia card.
 * Layered editorial product shot: main analytics screen on the left,
 * a square dashboard "peek" behind it on the right, and one phone screen
 * (roles) floating in the foreground. Same hover-by-block treatment as
 * the Goldenbook showcase — no fake bezels, no white borders.
 */
export default function OperiaShowcase({ priority = false }) {
  const { lang } = useLanguage();
  const alt = ALT[lang] || ALT.en;
  const loading = priority ? 'eager' : 'lazy';

  return (
    <div className="operia-showcase" role="img" aria-label={alt}>
      <div className="operia-bg-glow" aria-hidden="true" />

      <div className="operia-frame operia-dashboard" aria-hidden="true">
        <img
          src={OPERIA_IMAGES.dashboard}
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>

      <div className="operia-frame operia-analytics" aria-hidden="true">
        <img
          src={OPERIA_IMAGES.analytics}
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>

      <div className="operia-frame operia-phone" aria-hidden="true">
        <img
          src={OPERIA_IMAGES.mobile}
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>
    </div>
  );
}
