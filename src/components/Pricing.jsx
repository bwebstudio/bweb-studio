import { useLanguage } from '../hooks/useLanguage.jsx';
import { useReveal } from '../hooks/useReveal.js';

function PriceCard({ item, i, fromLabel, includesLabel }) {
  const { ref, visible } = useReveal();
  return (
    <article
      ref={ref}
      className={`price-card reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${i * 70}ms` }}
    >
      <h3 className="price-card__title">{item.title}</h3>
      <div className="price-card__price">
        <span className="price-card__from">{fromLabel}</span>
        <span className="price-card__amount">{item.price}</span>
      </div>
      <p className="price-card__summary">{item.summary}</p>
      <div className="price-card__includes">
        <span className="price-card__includes-label">{includesLabel}</span>
        <p>{item.includes}</p>
      </div>
    </article>
  );
}

export default function Pricing() {
  const { t } = useLanguage();
  return (
    <section className="pricing section section--navy" id="pricing">
      <div className="container">
        <header className="section__head section__head--light">
          <h2 className="section__title">{t.pricing.title}</h2>
          <p className="section__intro">{t.pricing.intro}</p>
        </header>

        <div className="pricing__grid">
          {t.pricing.items.map((item, i) => (
            <PriceCard
              key={item.title}
              item={item}
              i={i}
              fromLabel={t.pricing.fromLabel}
              includesLabel={t.pricing.includesLabel}
            />
          ))}
        </div>

        <p className="pricing__note">{t.pricing.note}</p>
      </div>
    </section>
  );
}
