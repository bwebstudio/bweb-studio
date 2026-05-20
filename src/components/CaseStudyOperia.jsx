import { useEffect } from 'react';
import { useLanguage } from '../hooks/useLanguage.jsx';
import { useReveal } from '../hooks/useReveal.js';
import { useRoute, navLink } from '../hooks/useRoute.jsx';
import { caseOperia } from '../content/caseOperia.js';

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

/** Big tinted screenshot used in feature blocks. Hover reveals full color. */
function BigShot({ src, alt, eager = false, className = '' }) {
  return (
    <figure className={`op-shot hover-group ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </figure>
  );
}

export default function CaseStudyOperia() {
  const { lang, t: site } = useLanguage();
  const { navigate } = useRoute();
  const t = caseOperia[lang] || caseOperia.en;

  useEffect(() => {
    document.title = `Operia — ${site.meta.title}`;
    return () => {
      document.title = site.meta.title;
    };
  }, [lang, site.meta.title]);

  const homeLink = navLink(navigate, '/');
  const contactLink = navLink(navigate, '/#contact');

  return (
    <article className="case case--operia">
      {/* HERO — text only, lets the dashboard image below be the visual */}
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

      {/* HERO IMAGE — full-width dashboard, edge to edge in the container */}
      <section className="case-hero-image">
        <div className="container">
          <Reveal>
            <BigShot
              src={t.heroImage.src}
              alt={t.heroImage.alt}
              eager
              className="op-shot--hero"
            />
          </Reveal>
        </div>
      </section>

      {/* CONTEXT — problem + approach */}
      <section className="section section--ivory">
        <div className="container">
          <Reveal>
            <h2 className="section__title case-context__title">{t.context.title}</h2>
          </Reveal>
          <div className="case-context__grid">
            {t.context.blocks.map((b, i) => (
              <Reveal key={b.label} delay={i * 80} className="case-context__block">
                <span className="case-context__label">{b.label}</span>
                <p className="case-context__copy">{b.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE — Performance analytics (big single image) */}
      {(() => {
        const f = t.features.find((x) => x.id === 'analytics');
        if (!f) return null;
        return (
          <section className="section section--navy">
            <div className="container">
              <Reveal className="op-feature__head">
                <span className="eyebrow">{f.eyebrow}</span>
                <h2 className="op-feature__title">{f.title}</h2>
                <p className="op-feature__copy">{f.copy}</p>
              </Reveal>
              <Reveal delay={120}>
                <BigShot src={f.image.src} alt={f.image.alt} />
              </Reveal>
            </div>
          </section>
        );
      })()}

      {/* FEATURE — Mobile experience (two phones side by side) */}
      {(() => {
        const f = t.features.find((x) => x.id === 'mobile');
        if (!f) return null;
        return (
          <section className="section section--navy">
            <div className="container">
              <Reveal className="op-feature__head">
                <span className="eyebrow">{f.eyebrow}</span>
                <h2 className="op-feature__title">{f.title}</h2>
                <p className="op-feature__copy">{f.copy}</p>
              </Reveal>
              <Reveal delay={120}>
                <div className="op-phones hover-group">
                  {f.images.map((img) => (
                    <figure key={img.src} className="op-phone-shot">
                      <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
                    </figure>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>
        );
      })()}

      {/* OUTCOMES */}
      <section className="section section--ivory">
        <div className="container case-outcomes">
          <Reveal>
            <h2 className="section__title">{t.outcomes.title}</h2>
          </Reveal>
          <ul className="case-outcomes__list">
            {t.outcomes.items.map((item, i) => (
              <Reveal key={item} delay={i * 70} className="case-outcomes__item">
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
    </article>
  );
}
