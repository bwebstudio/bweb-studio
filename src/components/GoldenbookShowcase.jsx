import { useLanguage } from '../hooks/useLanguage.jsx';

const ALT = {
  en: 'Goldenbook Go web and mobile product screens',
  pt: 'Ecrãs web e mobile da Goldenbook Go',
};

/**
 * GoldenbookShowcase — image-only composition for the Goldenbook Go card.
 * Contains no text, labels or chips: title/description/tags are rendered
 * separately by the surrounding card. The whole composition is one hover
 * block — entering anywhere reveals all screenshots together.
 */
export default function GoldenbookShowcase({ priority = false }) {
  const { lang } = useLanguage();
  const alt = ALT[lang] || ALT.en;
  const loading = priority ? 'eager' : 'lazy';

  return (
    <div className="gb-showcase" role="img" aria-label={alt}>
      <div className="gb-bg-glow" aria-hidden="true" />

      <div className="gb-dashboard-layer" aria-hidden="true">
        <img
          src="/images/goldenbook-go/dash-gb2-clean.png"
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>

      <div className="gb-web-frame" aria-hidden="true">
        <img
          src="/images/goldenbook-go/web-gb-2.png"
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>

      <div className="gb-phone gb-phone--discover" aria-hidden="true">
        <img
          src="/images/goldenbook-go/app-gb3.png"
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>

      <div className="gb-phone gb-phone--concierge" aria-hidden="true">
        <img
          src="/images/goldenbook-go/app-gb2.png"
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>
    </div>
  );
}
