import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type RoutePath =
  | '/'
  // Who We Are
  | '/who-we-are'
  | '/who-we-are/ceos-vision'
  | '/who-we-are/history'
  | '/who-we-are/why-us'
  | '/who-we-are/corporate-responsibility'
  // Sectors (Infrastructure + Building)
  | '/sectors'
  | '/sectors/urban-development'
  | '/sectors/public-health'
  | '/sectors/communal'
  | '/sectors/amusement-parks'
  | '/sectors/offices'
  | '/sectors/retails-commercials'
  | '/sectors/mixed-use-developments'
  | '/sectors/education'
  | '/sectors/residential'
  | '/sectors/hospital-healthcare'
  | '/sectors/high-rises'
  // Services (Urban Planning, Infra Planning & Design, Civil & Architectural, Management)
  | '/services'
  | '/services/urban-planning'
  | '/services/transportation'
  | '/services/architectural'
  | '/services/structure'
  | '/services/mep'
  | '/services/project-management'
  | '/services/contracts'
  // Projects
  | '/projects'
  | '/projects/infrastructure'
  | '/projects/buildings'
  | `/projects/${string}`
  // Leadership
  | '/leadership'
  | '/leadership/our-team'
  | '/leadership/awards-accreditation'
  | '/associates/naeem-khan'
  | '/associates/ali-ahmed-siddiqui'
  | '/associates/ubaid-yousuf'
  // Career
  | '/career/why-join-us'
  | '/career/job-opportunities'
  // Contact
  | '/contact';

interface RouterContextValue {
  currentPath: RoutePath;
  navigate: (path: RoutePath) => void;
}

const VALID_PATHS = new Set<string>([
  '/',
  '/who-we-are',
  '/who-we-are/ceos-vision',
  '/who-we-are/history',
  '/who-we-are/why-us',
  '/who-we-are/corporate-responsibility',
  '/sectors',
  '/sectors/urban-development',
  '/sectors/public-health',
  '/sectors/communal',
  '/sectors/amusement-parks',
  '/sectors/offices',
  '/sectors/retails-commercials',
  '/sectors/mixed-use-developments',
  '/sectors/education',
  '/sectors/residential',
  '/sectors/hospital-healthcare',
  '/sectors/high-rises',
  '/services',
  '/services/urban-planning',
  '/services/transportation',
  '/services/architectural',
  '/services/structure',
  '/services/mep',
  '/services/project-management',
  '/services/contracts',
  '/projects',
  '/projects/infrastructure',
  '/projects/buildings',
  '/leadership',
  '/leadership/our-team',
  '/leadership/awards-accreditation',
  '/associates/naeem-khan',
  '/associates/ali-ahmed-siddiqui',
  '/associates/ubaid-yousuf',
  '/career/why-join-us',
  '/career/job-opportunities',
  '/contact',
]);

function normalizePath(raw: string): RoutePath {
  const cleaned = raw.replace(/^#/, '') || '/';
  if (VALID_PATHS.has(cleaned) || cleaned.startsWith('/projects/')) {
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
    if (hashPath) {
      return normalizePath(hashPath);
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
