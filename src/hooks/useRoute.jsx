import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const RouteContext = createContext(null);

function readPath() {
  if (typeof window === 'undefined') return '/';
  return window.location.pathname || '/';
}

export function RouteProvider({ children }) {
  const [path, setPath] = useState(readPath);

  useEffect(() => {
    const onPop = () => setPath(readPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to, { replace = false } = {}) => {
    if (typeof window === 'undefined') return;
    // Split pathname and hash so we can do clean route matching + smooth
    // scroll to a section without breaking the routing key.
    const hashIdx = to.indexOf('#');
    const pathname = (hashIdx >= 0 ? to.slice(0, hashIdx) : to) || '/';
    const hash = hashIdx >= 0 ? to.slice(hashIdx + 1) : '';
    const samePathname = pathname === window.location.pathname;

    if (samePathname) {
      // Same page: keep the URL hash in sync but don't re-render.
      if (hash) window.history.replaceState({}, '', to);
    } else if (replace) {
      window.history.replaceState({}, '', to);
    } else {
      window.history.pushState({}, '', to);
    }
    setPath(pathname);

    const scrollToTarget = () => {
      if (hash) {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    };

    // If we navigated to a new page, the target section won't exist until
    // after the next render. Wait one frame.
    if (samePathname) scrollToTarget();
    else requestAnimationFrame(scrollToTarget);
  }, []);

  const value = useMemo(() => ({ path, navigate }), [path, navigate]);

  return <RouteContext.Provider value={value}>{children}</RouteContext.Provider>;
}

export function useRoute() {
  const ctx = useContext(RouteContext);
  if (!ctx) throw new Error('useRoute must be used inside RouteProvider');
  return ctx;
}

/** Helper for <a> elements that should drive the in-app router. */
export function navLink(navigate, to) {
  return {
    href: to,
    onClick: (e) => {
      // Allow new-tab / modifier clicks to use the real link.
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      e.preventDefault();
      navigate(to);
    },
  };
}
