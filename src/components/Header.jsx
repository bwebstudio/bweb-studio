import { useEffect, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage.jsx';
import { useRoute } from '../hooks/useRoute.jsx';

function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div className="lang-switch" role="group" aria-label={t.nav.langLabel}>
      <button
        type="button"
        className={lang === 'en' ? 'is-active' : ''}
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        className={lang === 'pt' ? 'is-active' : ''}
        onClick={() => setLang('pt')}
        aria-pressed={lang === 'pt'}
      >
        PT
      </button>
    </div>
  );
}

export default function Header() {
  const { t } = useLanguage();
  const { path, navigate } = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 880) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    // If we're on a sub-page, route home then scroll to section after paint.
    if (path !== '/') {
      navigate(id === 'top' ? '/' : `/#${id}`);
      requestAnimationFrame(() => {
        const el = id === 'top' ? null : document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      return;
    }
    const el = id === 'top' ? null : document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a
            href="#top"
            className="site-header__logo"
            aria-label="BWEB Studio"
            onClick={(e) => handleNavClick(e, 'top')}
          >
            <img src="/images/logo-white.png" alt="BWEB Studio" width="140" height="36" />
          </a>

          <nav className="site-nav" aria-label="Primary">
            <ul>
              {t.nav.links.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} onClick={(e) => handleNavClick(e, link.id)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <LanguageSwitch />
            <a
              href="#contact"
              className="btn btn--primary btn--sm site-header__cta"
              onClick={(e) => handleNavClick(e, 'contact')}
            >
              {t.nav.cta}
            </a>
            <button
              type="button"
              className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
              aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Rendered OUTSIDE .site-header so backdrop-filter on the header
          doesn't turn it into the containing block for this fixed element. */}
      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav aria-label="Mobile">
          <ul>
            {t.nav.links.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={(e) => handleNavClick(e, link.id)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__footer">
          <LanguageSwitch />
          <a
            href="#contact"
            className="btn btn--primary"
            onClick={(e) => handleNavClick(e, 'contact')}
          >
            {t.nav.cta}
          </a>
        </div>
      </div>
    </>
  );
}
