import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';

const RouterContext = createContext({
  path: '/',
  navigate: () => {}
});

const KNOWN_ROUTES = new Set([
  '/',
  '/projects',
  '/services',
  '/testerscan',
  '/lab',
  '/versions',
  '/certificates',
  '/credentials',
  '/journey',
  '/about',
  '/contact'
]);

const HASH_MAP = {
  '#overview': '/',
  '#projects': '/projects',
  '#barrel': '/lab',
  '#versions': '/lab',
  '#services': '/services',
  '#testerscan': '/testerscan',
  '#skills': '/about',
  '#credentials': '/certificates',
  '#certificates': '/certificates',
  '#contact': '/contact'
};

function detectBasePath() {
  if (typeof window === 'undefined') return '';
  const rawBase = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  if (rawBase && rawBase !== '.') return rawBase;

  const pathname = window.location.pathname || '/';
  const clean = pathname.replace(/\/index\.html$/i, '').replace(/\/+$/, '');
  if (!clean) return '';

  const segments = clean.split('/').filter(Boolean);
  const last = `/${segments[segments.length - 1] || ''}`;
  if (KNOWN_ROUTES.has(last)) {
    const prefix = segments.slice(0, -1).join('/');
    return prefix ? `/${prefix}` : '';
  }
  return clean;
}

const BASE_PATH = detectBasePath();

function normalizeRoute(rawPath) {
  if (!rawPath) return '/';
  let p = rawPath.split('?')[0].split('#')[0];
  if (BASE_PATH && p.startsWith(BASE_PATH)) {
    p = p.slice(BASE_PATH.length);
  }
  p = p.replace(/\/index\.html$/i, '').replace(/\/+$/, '') || '/';
  if (!p.startsWith('/')) p = `/${p}`;
  if (p === '/versions') return '/lab';
  if (p === '/credentials') return '/certificates';
  if (p === '/journey') return '/about';
  return p;
}

function getInitialRoute() {
  if (typeof window === 'undefined') return '/';

  // Handle GitHub Pages 404.html SPA query redirect (?p=/projects)
  const params = new URLSearchParams(window.location.search);
  const redirected = params.get('p');
  if (redirected) {
    const target = normalizeRoute(redirected);
    const nextUrl = `${BASE_PATH}${target === '/' ? '/' : target}`;
    window.history.replaceState(null, '', nextUrl);
    return target;
  }

  // Map legacy hash links (#projects, #contact, etc.) cleanly
  const hash = window.location.hash.toLowerCase();
  if (hash && HASH_MAP[hash]) {
    const target = HASH_MAP[hash];
    const nextUrl = `${BASE_PATH}${target === '/' ? '/' : target}`;
    window.history.replaceState(null, '', nextUrl);
    return target;
  }

  return normalizeRoute(window.location.pathname);
}

const ROUTE_META = {
  '/': {
    title: 'Earlnis Pajo (Earlnis Willan A. Pajo) — Official Portfolio · Owner of TesterScan.me',
    description: 'Official personal portfolio of Earlnis Willan A. Pajo, also known as Earlnis Pajo, Owner of TesterScan.me.',
    canonical: 'https://earlnis.dev/'
  },
  '/projects': {
    title: 'Projects — Earlnis Pajo Portfolio · Owner of TesterScan.me',
    description: 'Explore real projects by Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me, including TesterScan.me and web, backend, and mobile builds.',
    canonical: 'https://earlnis.dev/projects/'
  },
  '/services': {
    title: 'Capabilities & Workflow — Earlnis Pajo · Owner of TesterScan.me',
    description: 'Technical capabilities and project workflow of Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me.',
    canonical: 'https://earlnis.dev/services/'
  },
  '/testerscan': {
    title: 'TesterScan.me — Website Security Assessment by Earlnis Pajo',
    description: 'Explore TesterScan, my read-only tool for reviewing HTTPS, security headers and DNS configuration.',
    canonical: 'https://earlnis.dev/testerscan/'
  },
  '/lab': {
    title: 'Portfolio Archive — Earlnis Pajo (earlnis.dev)',
    description: 'Portfolio Version 1 & Version 2 archive of Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me.',
    canonical: 'https://earlnis.dev/lab/'
  },
  '/certificates': {
    title: 'Verified Certificates — Earlnis Pajo (Earlnis Willan A. Pajo)',
    description: 'Verified certificates earned by Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me.',
    canonical: 'https://earlnis.dev/certificates/'
  },
  '/about': {
    title: 'About Earlnis Pajo (Earlnis Willan A. Pajo) — Owner of TesterScan.me',
    description: 'Who is Earlnis Pajo? Learn about Earlnis Willan A. Pajo, Owner of TesterScan.me, his profile, education, skills, and official website.',
    canonical: 'https://earlnis.dev/about/'
  },
  '/contact': {
    title: 'Contact & FAQs — Earlnis Pajo · Owner of TesterScan.me',
    description: 'Official contact page and FAQs for Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me.',
    canonical: 'https://earlnis.dev/contact/'
  }
};

function syncDocumentSeo(path) {
  if (typeof document === 'undefined') return;
  const meta = ROUTE_META[path] || ROUTE_META['/'];
  document.title = meta.title;
  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  };
  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[property="og:url"]', 'content', meta.canonical);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);
  setMeta('link[rel="canonical"]', 'href', meta.canonical);
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(getInitialRoute);

  const navigate = useCallback((to, options = {}) => {
    const raw = String(to || '/');
    const hashIdx = raw.indexOf('#');
    const hash = hashIdx >= 0 ? raw.slice(hashIdx) : '';
    const next = normalizeRoute(raw);
    setPath((prev) => {
      if (prev === next && !hash && !options.force) return prev;
      if (typeof window !== 'undefined') {
        document.documentElement.classList.add('has-navigated');
        const fullUrl = `${BASE_PATH}${next === '/' ? '/' : next}${hash}`;
        if (options.replace) {
          window.history.replaceState(null, '', fullUrl);
        } else {
          window.history.pushState(null, '', fullUrl);
        }
        window.dispatchEvent(new CustomEvent('route-hash-change', { detail: { path: next, hash } }));
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      document.documentElement.classList.add('has-navigated');
      setPath(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    syncDocumentSeo(path);
    const panel = document.getElementById('shell-panel');
    if (panel) panel.scrollTop = 0;
    window.scrollTo(0, 0);
  }, [path]);

  const value = useMemo(() => ({ path, navigate, basePath: BASE_PATH }), [path, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({ to, className = '', activeClassName = 'active', exact = false, onClick, children, ...rest }) {
  const { path, navigate, basePath } = useRouter();
  const normalized = normalizeRoute(to);
  const isActive = exact || normalized === '/' ? path === normalized : path === normalized || path.startsWith(`${normalized}/`);
  const href = `${basePath}${normalized === '/' ? '/' : normalized}`;

  const handleClick = (event) => {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(normalized);
  };

  const cls = [className, isActive ? activeClassName : ''].filter(Boolean).join(' ');

  return (
    <a href={href} className={cls} aria-current={isActive ? 'page' : undefined} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
