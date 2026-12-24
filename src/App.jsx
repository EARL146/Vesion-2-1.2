import React, { useEffect, useState } from 'react';
import { useRouter, Link } from './lib/router';
import HeroCanvas from './components/HeroCanvas';
import LeftRail from './components/LeftRail';
import ConnectionIntro from './components/ConnectionIntro';
import AccessibilityMenu from './components/AccessibilityMenu';
import ChatBuddy from './components/ChatBuddy';
import ProjectModal from './components/ProjectModal';
import CertificateModal from './components/CertificateModal';
import ResumeModal from './components/ResumeModal';

import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPage from './pages/ServicesPage';
import TesterScanPage from './pages/TesterScanPage';
import LabPage from './pages/LabPage';
import CertificatesPage from './pages/CertificatesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

const VIEW_COUNTER_API = (
  import.meta.env.VITE_CONTACT_API_URL ||
  'https://earlnis-contact-worker.earlypajo.workers.dev'
).replace(/\/+$/, '');
const FALLBACK_COUNTER_BASE = 'https://abacus.jasoncameron.dev';
const VIEWS_STORAGE_KEY = 'earlnis_cached_views';

function getInitialCachedViews() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(VIEWS_STORAGE_KEY);
    if (raw === null) return null;
    const parsed = Number.parseInt(raw, 10);
    return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
  } catch {
    return null;
  }
}

export default function App() {
  const { path } = useRouter();
  const [visitorCount, setVisitorCount] = useState(getInitialCachedViews);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [activeCertIndex, setActiveCertIndex] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const handleOpenResume = () => setIsResumeOpen(true);
    window.addEventListener('open-resume', handleOpenResume);
    return () => window.removeEventListener('open-resume', handleOpenResume);
  }, []);

  useEffect(() => {
    let active = true;
    const host = window.location.hostname.toLowerCase();
    const isLocal =
      import.meta.env.DEV || host === 'localhost' || host === '127.0.0.1' || host === '::1';

    const saveViews = (views) => {
      if (!active || !Number.isSafeInteger(views) || views < 0) return;
      setVisitorCount(views);
      try {
        window.localStorage.setItem(VIEWS_STORAGE_KEY, String(views));
      } catch {
        // Ignore storage quota / privacy mode errors.
      }
    };

    const syncGlobalViews = async (trackVisit) => {
      try {
        const res = await fetch(`${VIEW_COUNTER_API}/api/views`, {
          method: trackVisit ? 'POST' : 'GET',
          cache: 'no-store',
          keepalive: trackVisit
        });
        if (res.ok) {
          const data = await res.json();
          const views = Number(data.views);
          if (Number.isSafeInteger(views) && views >= 0) {
            saveViews(views);
            return;
          }
        }
      } catch {
        // Fall through to backup counter.
      }

      try {
        const mode = trackVisit ? 'hit' : 'get';
        const res = await fetch(`${FALLBACK_COUNTER_BASE}/${mode}/earlnis.dev/visits`, {
          cache: 'no-store'
        });
        if (!res.ok) return;
        const data = await res.json();
        const views = Number(data.value);
        if (Number.isSafeInteger(views) && views >= 0) {
          saveViews(views);
        }
      } catch {
        // Keep cached or fallback label when offline.
      }
    };

    syncGlobalViews(!isLocal);
    const timer = window.setInterval(() => syncGlobalViews(false), 60000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  const renderPage = () => {
    switch (path) {
      case '/':
        return (
          <HomePage
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenProject={(id) => setActiveProjectId(id)}
          />
        );
      case '/projects':
        return <ProjectsPage onOpenProject={(id) => setActiveProjectId(id)} />;
      case '/services':
        return <ServicesPage />;
      case '/testerscan':
        return <TesterScanPage />;
      case '/lab':
        return <LabPage onOpenProject={(id) => setActiveProjectId(id)} />;
      case '/certificates':
        return <CertificatesPage onOpenCertificate={(idx) => setActiveCertIndex(idx)} />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage onOpenResume={() => setIsResumeOpen(true)} />;
      default:
        return (
          <section className="page-view page-notfound">
            <div className="sweep-glass notfound-box">
              <span className="view__eyebrow">404</span>
              <h2 className="view__title">Page not found.</h2>
              <p className="view__lede">That route doesn&apos;t exist on this portfolio.</p>
              <Link to="/" className="home__cta">
                <span>Back to Home</span>
              </Link>
            </div>
          </section>
        );
    }
  };

  return (
    <>
      <div className="shell">
        <HeroCanvas />

      <a className="skip-link" href="#shell-panel">
        Skip to main content
      </a>

      <LeftRail
        visitorCount={visitorCount}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <main id="shell-panel" className="shell__panel" tabIndex={-1}>
        <div key={path} className="shell__route">
          {renderPage()}
        </div>
      </main>

      <AccessibilityMenu />

      <ChatBuddy onOpenResume={() => setIsResumeOpen(true)} />

      <ProjectModal
        projectId={activeProjectId}
        onSelectProject={(id) => setActiveProjectId(id)}
        onClose={() => setActiveProjectId(null)}
      />

      <CertificateModal
        certIndex={activeCertIndex}
        onSelectIndex={(idx) => setActiveCertIndex(idx)}
        onClose={() => setActiveCertIndex(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
      </div>

      {showIntro && <ConnectionIntro onDone={() => setShowIntro(false)} />}
    </>
  );
}
