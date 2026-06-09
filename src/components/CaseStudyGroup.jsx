import { useEffect, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage.jsx';
import { useReveal } from '../hooks/useReveal.js';
import { useRoute, navLink } from '../hooks/useRoute.jsx';
import Lightbox from './Lightbox.jsx';

function Reveal({ children, className = '', delay = 0 }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function ExampleBlock({ example, eager = false, onOpen }) {
  const browsers = (example.gallery || []).filter((g) => g.kind !== 'phone');
  const phones = (example.gallery || []).filter((g) => g.kind === 'phone');
  // Lightbox sees: hero first, then browsers (in shown order), then phones.
  const lightboxImages = [
    { src: example.hero.src, alt: example.hero.alt },
    ...browsers.map((g) => ({ src: g.src, alt: g.alt })),
    ...phones.map((g) => ({ src: g.src, alt: g.alt })),
  ];
  const handleOpen = (idx) => onOpen(lightboxImages, idx);

  return (
    <article className="grouped-example">
      <Reveal className="grouped-example__head">
        <span className="eyebrow">{example.eyebrow}</span>
        <h3 className="grouped-example__title">{example.title}</h3>
        <p className="grouped-example__copy">{example.copy}</p>
      </Reveal>
      <Reveal delay={120}>
        <button
          type="button"
          className="lightbox-trigger op-shot op-shot--hero"
          onClick={() => handleOpen(0)}
          aria-label={example.hero.alt}
        >
          <img src={example.hero.src} alt={example.hero.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
        </button>
      </Reveal>

      {browsers.length > 0 && (
        <Reveal delay={160}>
          <div className={`grouped-gallery__browsers grouped-gallery__browsers--${browsers.length}`}>
            {browsers.map((img, idx) => (
              <button
                type="button"
                key={img.src}
                className="lightbox-trigger grouped-gallery__browser"
                onClick={() => handleOpen(1 + idx)}
                aria-label={img.alt}
              >
                <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </Reveal>
      )}

      {phones.length > 0 && (
        <Reveal delay={200}>
          <div className="grouped-gallery__phones">
            {phones.map((img, idx) => (
              <button
                type="button"
                key={img.src}
                className="lightbox-trigger grouped-gallery__phone"
                onClick={() => handleOpen(1 + browsers.length + idx)}
                aria-label={img.alt}
              >
                <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </Reveal>
      )}
    </article>
  );
}

/**
 * CaseStudyGroup, shared layout for category/grouped case pages
 * (Boutique Websites, Creative & Editorial Platforms). Accepts a bilingual
 * content object via `dataByLang` keyed by language code.
 */
export default function CaseStudyGroup({ dataByLang, titlePrefix }) {
  const { lang, t: site } = useLanguage();
  const { navigate } = useRoute();
  const t = dataByLang[lang] || dataByLang.en;
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    document.title = `${titlePrefix}, ${site.meta.title}`;
    return () => {
      document.title = site.meta.title;
    };
  }, [lang, site.meta.title, titlePrefix]);

  const homeLink = navLink(navigate, '/');
  const contactLink = navLink(navigate, '/#contact');

  const handleOpen = (images, openIndex) => setLightbox({ images, openIndex });

  return (
    <article className="case">
      {/* HERO, text only */}
      <section className="case-hero case-hero--text">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__glow hero__glow--a" />
          <div className="hero__glow hero__glow--b" />
        </div>

        <div className="container case-hero__inner case-hero__inner--text">
          <a className="case-back" {...homeLink}>{t.backToHome}</a>

          <Reveal className="case-hero__text case-hero__text--wide">
            <span className="eyebrow">{t.hero.eyebrow}</span>
            <h1 className="case-hero__title case-hero__title--xl">{t.hero.title}</h1>
            <p className="case-hero__kicker">{t.hero.kicker}</p>
            <p className="case-hero__copy">{t.hero.copy}</p>
          </Reveal>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="section section--ivory">
        <div className="container">
          <Reveal className="case-overview">
            <h2 className="section__title">{t.overview.title}</h2>
            <p className="case-overview__copy">{t.overview.copy}</p>
          </Reveal>
        </div>
      </section>

      {/* EXAMPLES */}
      <section className="section section--navy grouped-examples">
        <div className="container">
          {t.examples.map((example, i) => (
            <ExampleBlock
              key={example.id}
              example={example}
              eager={i === 0}
              onOpen={handleOpen}
            />
          ))}
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="section section--ivory">
        <div className="container case-outcomes">
          <Reveal>
            <h2 className="section__title">{t.capabilities.title}</h2>
          </Reveal>
          <ul className="grouped-capabilities">
            {t.capabilities.items.map((item, i) => (
              <Reveal key={item} delay={i * 60} className="grouped-capabilities__item">
                <span aria-hidden="true">→</span>
                <span>{item}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section section--navy case-cta">
        <div className="container case-cta__inner">
          <Reveal>
            <h2 className="section__title">{t.finalCta.title}</h2>
            <p className="case-cta__copy">{t.finalCta.copy}</p>
            <a className="btn btn--primary" {...contactLink}>
              {t.finalCta.button}
            </a>
          </Reveal>
        </div>
      </section>

      <Lightbox
        images={lightbox ? lightbox.images : []}
        openIndex={lightbox ? lightbox.openIndex : null}
        onClose={() => setLightbox(null)}
        onNavigate={(i) => setLightbox((p) => (p ? { ...p, openIndex: i } : null))}
      />
    </article>
  );
}
