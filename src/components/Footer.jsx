import { useLanguage } from '../hooks/useLanguage.jsx';
import { useRoute } from '../hooks/useRoute.jsx';

export default function Footer() {
  const { t, lang, setLang } = useLanguage();
  const { path, navigate } = useRoute();
  const year = new Date().getFullYear();

  const handleNav = (e, id) => {
    e.preventDefault();
    if (path !== '/') {
      navigate(`/#${id}`);
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <img
            src="/images/logo-white.png"
            alt="BWEB Studio"
            width="140"
            height="36"
            className="site-footer__logo"
          />
          <p className="site-footer__tagline">{t.footer.tagline}</p>
        </div>

        <div>
          <h4 className="site-footer__title">{t.footer.navTitle}</h4>
          <ul className="site-footer__list">
            {t.nav.links.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={(e) => handleNav(e, link.id)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="site-footer__title">{t.footer.langTitle}</h4>
          <ul className="site-footer__list site-footer__list--inline">
            <li>
              <button
                type="button"
                className={`linklike ${lang === 'en' ? 'is-active' : ''}`}
                onClick={() => setLang('en')}
              >
                English
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`linklike ${lang === 'pt' ? 'is-active' : ''}`}
                onClick={() => setLang('pt')}
              >
                Português
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="site-footer__title">{t.footer.locationsTitle}</h4>
          <p className="site-footer__locations">{t.footer.locations}</p>
          <a className="site-footer__email" href={`mailto:${t.contact.email}`}>
            {t.contact.email}
          </a>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>© {year} BWEB Studio. {t.footer.rights}</p>
      </div>
    </footer>
  );
}
