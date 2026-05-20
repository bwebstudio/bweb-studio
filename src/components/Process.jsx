import { useLanguage } from '../hooks/useLanguage.jsx';
import { useReveal } from '../hooks/useReveal.js';

function Step({ step, i }) {
  const { ref, visible } = useReveal();
  return (
    <li
      ref={ref}
      className={`process__step reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${i * 70}ms` }}
    >
      <span className="process__n">{step.n}</span>
      <div className="process__body">
        <h3 className="process__title">{step.title}</h3>
        <p className="process__copy">{step.copy}</p>
      </div>
    </li>
  );
}

export default function Process() {
  const { t } = useLanguage();
  return (
    <section className="process section section--ivory" id="process">
      <div className="container">
        <header className="section__head">
          <h2 className="section__title">{t.process.title}</h2>
        </header>
        <ol className="process__list">
          {t.process.steps.map((step, i) => (
            <Step key={step.n} step={step} i={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
