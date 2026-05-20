import { useLanguage } from '../hooks/useLanguage.jsx';

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__glow hero__glow--a" />
        <div className="hero__glow hero__glow--b" />
        <svg className="hero__lines" viewBox="0 0 1440 800" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5DB8FF" stopOpacity="0" />
              <stop offset="50%" stopColor="#5DB8FF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#5DB8FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 620 Q 360 540 720 600 T 1440 560" stroke="url(#lg1)" strokeWidth="1" fill="none" />
          <path d="M0 680 Q 360 620 720 660 T 1440 640" stroke="url(#lg1)" strokeWidth="1" fill="none" opacity="0.6" />
          <path d="M0 740 Q 360 700 720 720 T 1440 720" stroke="url(#lg1)" strokeWidth="1" fill="none" opacity="0.4" />
        </svg>
      </div>

      <div className="container hero__inner">
        <span className="eyebrow">{t.hero.eyebrow}</span>
        <h1 className="hero__heading">{t.hero.heading}</h1>
        <p className="hero__sub">{t.hero.sub}</p>

        <div className="hero__ctas">
          <button type="button" className="btn btn--primary" onClick={() => scrollTo('contact')}>
            {t.hero.primaryCta}
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => scrollTo('work')}>
            {t.hero.secondaryCta}
          </button>
        </div>
      </div>

      <div className="hero__mark" aria-hidden="true">
        <span className="hero__mark-line" />
        <span className="hero__mark-dot" />
      </div>
    </section>
  );
}
