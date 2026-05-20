import { useLanguage } from '../hooks/useLanguage.jsx';

const ALT = {
  en: 'Editorial digital platforms — EVE Studio and Domingos portfolio',
  pt: 'Plataformas digitais editoriais — EVE Studio e portfólio Domingos',
};

/**
 * EditorialShowcase — image-only composition for the Creative & Editorial
 * Platforms card. EVE Studio leads (work grid as main + mobile about as
 * foreground phone); Domingos portfolio sits in the back as a darker
 * editorial peek. Same hover-by-block treatment as the other showcases.
 */
export default function EditorialShowcase({ priority = false }) {
  const { lang } = useLanguage();
  const alt = ALT[lang] || ALT.en;
  const loading = priority ? 'eager' : 'lazy';

  return (
    <div className="ed-showcase" role="img" aria-label={alt}>
      <div className="ed-bg-glow" aria-hidden="true" />

      <div className="ed-frame ed-peek" aria-hidden="true">
        <img
          src="/images/domingos-portfolio-clean/domingos-portfolio-concept-clean.png"
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>

      <div className="ed-frame ed-main" aria-hidden="true">
        <img
          src="/images/eve-studio-clean/eve-work-camera-clean.png"
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>

      <div className="ed-frame ed-phone" aria-hidden="true">
        <img
          src="/images/eve-studio-clean/eve-mobile-about-clean.png"
          alt=""
          loading={loading}
          decoding="async"
        />
      </div>
    </div>
  );
}
