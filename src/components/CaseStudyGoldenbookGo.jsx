import { useEffect, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage.jsx';
import { useReveal } from '../hooks/useReveal.js';
import { useRoute, navLink } from '../hooks/useRoute.jsx';
import TintedImage from './TintedImage.jsx';
import Lightbox from './Lightbox.jsx';
import { caseGoldenbookGo, IMAGES } from '../content/caseGoldenbookGo.js';

function Reveal({ children, delay = 0, className = '' }) {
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

function PillarBlock({ pillar, flip }) {
  return (
    <Reveal className={`pillar hover-group ${flip ? 'pillar--flip' : ''}`}>
      <div className="pillar__text">
        <h3 className="pillar__title">{pillar.title}</h3>
        <p className="pillar__copy">{pillar.copy}</p>
      </div>
      <div className={`pillar__media pillar__media--${pillar.id}`}>
        {pillar.images.map((img, i) => (
          <div key={img.src} className={`pillar__shot pillar__shot--${i + 1}`}>
            <TintedImage src={img.src} alt={img.alt} kind={img.kind} loading="lazy" />
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export default function CaseStudyGoldenbookGo() {
  const { lang, t: site } = useLanguage();
  const { navigate } = useRoute();
  const t = caseGoldenbookGo[lang] || caseGoldenbookGo.en;
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    document.title = `Goldenbook Go, ${site.meta.title}`;
    return () => {
      document.title = site.meta.title;
    };
  }, [lang, site.meta.title]);

  const homeLink = navLink(navigate, '/');
  const contactLink = navLink(navigate, '/#contact');

  return (
    <article className="case">
      {/* HERO */}
      <section className="case-hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__glow hero__glow--a" />
          <div className="hero__glow hero__glow--b" />
        </div>

        <div className="container case-hero__inner">
          <a className="case-back" {...homeLink}>{t.backToHome}</a>

          <div className="case-hero__text">
            <span className="eyebrow">{t.hero.eyebrow}</span>
            <h1 className="case-hero__title">{t.hero.title}</h1>
            <p className="case-hero__kicker">{t.hero.kicker}</p>
            <p className="case-hero__copy">{t.hero.copy}</p>
          </div>

          <div className="case-hero__collage hover-group" aria-hidden="true">
            <div className="case-hero__browser">
              <TintedImage src={IMAGES.web1} alt="" kind="browser" loading="eager" />
            </div>
            <div className="case-hero__phone case-hero__phone--a">
              <TintedImage src={IMAGES.app3} alt="" kind="phone" loading="eager" />
            </div>
            <div className="case-hero__phone case-hero__phone--b">
              <TintedImage src={IMAGES.app1} alt="" kind="phone" loading="eager" />
            </div>
          </div>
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

      {/* PILLARS */}
      <section className="section section--navy">
        <div className="container">
          <header className="section__head section__head--light">
            <h2 className="section__title">{t.pillars.title}</h2>
          </header>
          <div className="pillars">
            {t.pillars.items.map((pillar, i) => (
              <PillarBlock key={pillar.id} pillar={pillar} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="section section--ivory">
        <div className="container">
          <Reveal>
            <h2 className="section__title">{t.capabilities.title}</h2>
          </Reveal>
          <ul className="capabilities">
            {t.capabilities.items.map((item, i) => (
              <li key={item} className="capabilities__item" style={{ transitionDelay: `${i * 30}ms` }}>
                <span aria-hidden="true">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section section--navy">
        <div className="container">
          <header className="section__head section__head--light">
            <h2 className="section__title">{t.gallery.title}</h2>
            <p className="section__intro">{t.gallery.copy}</p>
          </header>

          <div className="gallery">
            {t.gallery.items.map((img, i) => (
              <Reveal key={img.src + i} delay={(i % 3) * 80} className={`gallery__item gallery__item--${img.kind}`}>
                <button
                  type="button"
                  className="lightbox-trigger"
                  onClick={() => setOpenIndex(i)}
                  aria-label={img.alt}
                >
                  <TintedImage src={img.src} alt={img.alt} kind={img.kind} loading="lazy" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section section--ivory">
        <div className="container case-why">
          <Reveal>
            <h2 className="section__title">{t.why.title}</h2>
            <p className="case-why__copy">{t.why.copy}</p>
          </Reveal>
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
        images={t.gallery.items}
        openIndex={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </article>
  );
}
