import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { content } from '../content/copy.js';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'bweb-lang';
const SUPPORTED = ['en', 'pt'];
const DEFAULT_LANG = 'en';

function getInitialLang() {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
  } catch (_) {
    // ignore storage errors (private mode, etc.)
  }
  return DEFAULT_LANG;
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);

  const setLang = useCallback((next) => {
    if (!SUPPORTED.includes(next)) return;
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const t = content[lang];
    document.documentElement.lang = t.meta.lang;
    document.title = t.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t.meta.description);
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: content[lang],
      supported: SUPPORTED,
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
