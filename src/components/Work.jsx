import { useLanguage } from '../hooks/useLanguage.jsx';
import { useReveal } from '../hooks/useReveal.js';
import { useRoute, navLink } from '../hooks/useRoute.jsx';
import GoldenbookShowcase from './GoldenbookShowcase.jsx';
import OperiaShowcase from './OperiaShowcase.jsx';
import BoutiqueShowcase from './BoutiqueShowcase.jsx';
import EditorialShowcase from './EditorialShowcase.jsx';

function FeaturedCard({ item }) {
  const { ref, visible } = useReveal();
  const { navigate } = useRoute();
  const link = item.href ? navLink(navigate, item.href) : null;

  const inner = (
    <>
      <GoldenbookShowcase />

      <div className="work-featured__body">
        <span className="work-card__category">{item.category}</span>
        <h3 className="work-featured__title">{item.title}</h3>
        <p className="work-featured__desc">{item.description}</p>
        <ul className="work-card__tags">
          {item.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {item.cta && (
          <span className="btn btn--primary btn--sm work-featured__cta">
            {item.cta} →
          </span>
        )}
      </div>
    </>
  );

  return (
    <article
      ref={ref}
      className={`work-featured reveal ${visible ? 'is-visible' : ''}`}
    >
      {link ? (
        <a className="work-featured__link" {...link}>
          {inner}
        </a>
      ) : (
        <div className="work-featured__link">{inner}</div>
      )}
    </article>
  );
}

const SHOWCASES = {
  operia: OperiaShowcase,
  boutique: BoutiqueShowcase,
  editorial: EditorialShowcase,
};

function WorkCard({ item, i }) {
  const { ref, visible } = useReveal();
  const { navigate } = useRoute();
  const link = item.href ? navLink(navigate, item.href) : null;
  const dark = item.id === 'editorial';

  const Showcase = SHOWCASES[item.id];
  const media = Showcase ? <Showcase /> : null;

  const body = (
    <div className="work-card__body">
      <span className="work-card__category">{item.category}</span>
      <h3 className="work-card__title">{item.title}</h3>
      <p className="work-card__desc">{item.description}</p>
      <ul className="work-card__tags">
        {item.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      {item.cta && (
        <span className="btn btn--primary btn--sm work-card__cta">
          {item.cta} →
        </span>
      )}
    </div>
  );

  return (
    <article
      ref={ref}
      className={`work-card reveal ${visible ? 'is-visible' : ''} ${dark ? 'work-card--dark' : 'work-card--light'}`}
      style={{ transitionDelay: `${i * 60}ms` }}
    >
      {link ? (
        <a className="work-card__inner" {...link}>
          {media}
          {body}
        </a>
      ) : (
        <div className="work-card__inner">
          {media}
          {body}
        </div>
      )}
    </article>
  );
}

export default function Work() {
  const { t } = useLanguage();
  const featured = t.work.items.find((it) => it.featured);
  const rest = t.work.items.filter((it) => !it.featured);

  return (
    <section className="work section section--navy" id="work">
      <div className="container">
        <header className="section__head section__head--light">
          <h2 className="section__title">{t.work.title}</h2>
          <p className="section__intro">{t.work.intro}</p>
        </header>

        {featured && <FeaturedCard item={featured} />}

        <div className="work__grid">
          {rest.map((item, i) => (
            <WorkCard key={item.id} item={item} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
