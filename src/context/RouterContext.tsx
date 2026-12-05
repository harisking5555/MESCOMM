import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type RoutePath =
  | '/'
  | '/about-us'
  | '/firm-overview'
  | '/registrations'
  | '/vision-values'
  | '/core-values'
  | '/leadership/founder-ceo'
  | '/team-associates'
  | '/associates/naeem-khan'
  | '/associates/ali-ahmed-siddiqui'
  | '/associates/ubaid-yousuf'
  | '/services'
  | '/services/consultancy'
  | '/services/electrical'
  | '/services/hvac'
  | '/services/plumbing'
  | '/services/fire-protection'
  | '/services/mechanical'
  | '/services/structure'
  | '/services/alternate-energy'
  | '/services/procurement'
  | '/services/vertical-transportation'
  | '/services/construction-management'
  | '/services/bim-modeling'
  | '/projects'
  | '/projects/infrastructure'
  | '/projects/buildings'
  | '/projects/industrial'
  | '/projects/education'
  | '/projects/healthcare'
  | '/projects/audits-reviews'
  | '/projects/residential'
  | '/sectors'
  | '/methodology'
  | '/client-approach'
  | '/contact';

interface RouterContextValue {
  currentPath: RoutePath;
  navigate: (path: RoutePath) => void;
}

const VALID_PATHS = new Set<string>([
  '/',
  '/about-us',
  '/firm-overview',
  '/registrations',
  '/vision-values',
  '/core-values',
  '/leadership/founder-ceo',
  '/team-associates',
  '/associates/naeem-khan',
  '/associates/ali-ahmed-siddiqui',
  '/associates/ubaid-yousuf',
  '/services',
  '/services/consultancy',
  '/services/electrical',
  '/services/hvac',
  '/services/plumbing',
  '/services/fire-protection',
  '/services/mechanical',
  '/services/structure',
  '/services/alternate-energy',
  '/services/procurement',
  '/services/vertical-transportation',
  '/services/construction-management',
  '/services/bim-modeling',
  '/projects',
  '/projects/infrastructure',
  '/projects/buildings',
  '/projects/industrial',
  '/projects/education',
  '/projects/healthcare',
  '/projects/audits-reviews',
  '/projects/residential',
  '/sectors',
  '/methodology',
  '/client-approach',
  '/contact',
]);

function normalizePath(raw: string): RoutePath {
  const cleaned = raw.replace(/^#/, '') || '/';
  if (VALID_PATHS.has(cleaned)) {
    return cleaned as RoutePath;
  }
  return '/';
}

const RouterContext = createContext<RouterContextValue>({
  currentPath: '/',
  navigate: () => {},
});

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() => {
    if (typeof window === 'undefined') return '/';
    const hashPath = window.location.hash ? window.location.hash.slice(1) : '';
    if (hashPath && VALID_PATHS.has(hashPath)) {
      return hashPath as RoutePath;
    }
    return normalizePath(window.location.pathname);
  });

  const navigate = useCallback((path: RoutePath) => {
    setCurrentPath(path);
    if (typeof window !== 'undefined') {
      window.history.pushState({ path }, '', path === '/' ? '/' : `#${path}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const hashPath = window.location.hash ? window.location.hash.slice(1) : '';
      const next = hashPath ? normalizePath(hashPath) : normalizePath(window.location.pathname);
      setCurrentPath(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
