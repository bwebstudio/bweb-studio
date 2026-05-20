import { useLanguage } from '../hooks/useLanguage.jsx';

const ALT = {
  en: 'Boutique service websites — Teresa Xavier and Top Creative',
  pt: 'Websites boutique de serviços — Teresa Xavier e Top Creative',
};

/**
 * BoutiqueShowcase — image-only composition for the Boutique Websites card.
 * Teresa Xavier leads as the main desktop hero; two foreground phones show
 * Teresa's portfolio and Top Creative's mobile homepage — both refined
 * service brands. No background peek (a half-cropped Top Creative desktop
 * read awkwardly); the secondary brand is communicated via its mobile
 * screen instead. Same hover-by-block treatment as the other showcases.
 */
export default function BoutiqueShowcase({ priority = false }) {
  const { lang } = useLanguage();
  const alt = ALT[lang] || ALT.en;
  const loading = priority ? 'eager' : 'lazy';

  return (
    <div className="bq-showcase" role="img" aria-label={alt}>
      <div className="bq-bg-glow" aria-hidden="true" />

      <div className="bq-frame bq-main" aria-hidden="true">
        <img
          src="/images/teresa-xavier-clean/teresa-hero-desktop-clean.png"
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>

      <div className="bq-frame bq-phone bq-phone--a" aria-hidden="true">
        <img
          src="/images/teresa-xavier-clean/teresa-portfolio-mobile-clean.png"
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>

      <div className="bq-frame bq-phone bq-phone--b" aria-hidden="true">
        <img
          src="/images/topcreative-clean/topcreative-hero-mobile-clean.png"
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>
    </div>
  );
}
