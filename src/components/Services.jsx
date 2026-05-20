import { useLanguage } from '../hooks/useLanguage.jsx';
import { useReveal } from '../hooks/useReveal.js';

function ServiceCard({ item, i }) {
  const { ref, visible } = useReveal();
  return (
    <article
      ref={ref}
      className={`service-card reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${i * 80}ms` }}
    >
      <span className="service-card__n">{item.n}</span>
      <h3 className="service-card__title">{item.title}</h3>
      <p className="service-card__copy">{item.copy}</p>
    </article>
  );
}

export default function Services() {
  const { t } = useLanguage();
  return (
    <section className="services section section--ivory" id="services">
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">{t.services.title}</h2>
          <p className="section__intro">{t.services.intro}</p>
        </header>

        <div className="services__grid">
          {t.services.items.map((item, i) => (
            <ServiceCard key={item.n} item={item} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
