import { useLanguage } from '../hooks/useLanguage.jsx';
import { useReveal } from '../hooks/useReveal.js';

export default function About() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal();
  return (
    <section className="about section section--ivory" id="about">
      <div className="container">
        <div ref={ref} className={`about__grid reveal ${visible ? 'is-visible' : ''}`}>
          <div className="about__text">
            <h2 className="section__title">{t.about.title}</h2>
            <p className="about__copy">{t.about.copy}</p>
            <ul className="about__bullets">
              {t.about.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="about__mark" aria-hidden="true">
            <div className="about__mark-frame">
              <img src="/images/logo-navy.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
