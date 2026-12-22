import { Component, lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import SeoHead from './components/SeoHead/SeoHead';
import HomeReveal, {
  clearHomeRevealTargets,
  shouldRunHomeReveal,
} from './components/HomeReveal/HomeReveal';
import HomePage from './pages/Home/HomePage';
import { initLenis, scrollToTop } from './utils/motion';

const ServicesPage = lazy(() => import('./pages/Services/ServicesPage'));
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetail/ServiceDetailPage')
);
const WorkPage = lazy(() => import('./pages/Work/WorkPage'));
const CaseStudyPage = lazy(() => import('./pages/Work/CaseStudyPage'));
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'));
const HeroExplorationPage = lazy(() =>
  import('./pages/HeroExploration/HeroExplorationPage')
);
const CentredHeroExplorationPage = lazy(() =>
  import('./pages/HeroExploration/CentredHeroExplorationPage')
);
const StudioExplorationPage = lazy(() =>
  import('./pages/HeroExploration/StudioExplorationPage')
);
const PillarsExplorationPage = lazy(() =>
  import('./pages/HeroExploration/PillarsExplorationPage')
);
const WhyMonolithExplorationPage = lazy(() =>
  import('./pages/HeroExploration/WhyMonolithExplorationPage')
);
const WhatWeDoExplorationPage = lazy(() =>
  import('./pages/HeroExploration/WhatWeDoExplorationPage')
);
const HeroStandalonePreview = lazy(() =>
  import('./pages/HeroExploration/HeroExplorationPage').then((m) => ({
    default: m.HeroStandalonePreview,
  }))
);

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToTop(true);
  }, [pathname]);

  return null;
}

function RouteFallback() {
  return (
    <div
      className="container"
      style={{ paddingBlock: '6rem', minHeight: '60vh' }}
      aria-live="polite"
    >
      <span className="eyebrow">LOADING</span>
    </div>
  );
}

function NotFoundPage() {
  return (
    <section
      className="container"
      style={{
        paddingBlock: 'clamp(5rem, 10vw, 9rem)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '1.25rem',
      }}
      aria-labelledby="not-found-heading"
    >
      <SeoHead
        route="/404"
        title="Page Not Found | SCALAROW"
        description="The page you requested could not be found on SCALAROW."
      />
      <span className="eyebrow eyebrow--amber">404 / NOT FOUND</span>
      <h1 id="not-found-heading" className="display-h1">
        This route doesn&apos;t exist.
      </h1>
      <p className="lead-text" style={{ maxWidth: '46ch' }}>
        The page may have moved or the URL may be mistyped. Head back to the
        homepage to explore SCALAROW.
      </p>
      <Link to="/" className="btn btn--primary">
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Back to Home</span>
      </Link>
    </section>
  );
}

class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <section
          className="container"
          style={{
            paddingBlock: 'clamp(5rem, 10vw, 8rem)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '1.25rem',
          }}
        >
          <span className="eyebrow eyebrow--amber">NAVIGATION NOTICE</span>
          <h1 className="display-h2">Unable to load this view.</h1>
          <p className="lead-text" style={{ maxWidth: '46ch' }}>
            A newer version of this page may be available. Reload to continue.
          </p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => window.location.reload()}
          >
            Reload Page
          </button>
        </section>
      );
    }
    return this.props.children;
  }
}

function AppShell() {
  const { pathname } = useLocation();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [homeRevealActive, setHomeRevealActive] = useState(() =>
    shouldRunHomeReveal(pathname)
  );

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (pathname !== '/' && homeRevealActive) {
      setHomeRevealActive(false);
    } else if (pathname === '/' && !homeRevealActive && shouldRunHomeReveal('/')) {
      setHomeRevealActive(true);
    }
  }

  useEffect(() => {
    if (pathname !== '/') {
      clearHomeRevealTargets();
    }
  }, [pathname]);

  return (
    <>
      <ScrollToTop />
      {homeRevealActive && pathname === '/' && (
        <HomeReveal onComplete={() => setHomeRevealActive(false)} />
      )}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="page-main">
        <RouteErrorBoundary>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route
                path="/"
                element={<HomePage deferHeroEntrance={homeRevealActive} />}
              />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/projects" element={<WorkPage />} />
              <Route path="/work/:slug" element={<CaseStudyPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/exploration/hero" element={<HeroExplorationPage />} />
              <Route
                path="/exploration/centred-hero"
                element={<CentredHeroExplorationPage />}
              />
              <Route
                path="/exploration/studio"
                element={<StudioExplorationPage />}
              />
              <Route
                path="/exploration/pillars"
                element={<PillarsExplorationPage />}
              />
              <Route
                path="/exploration/why-scalarow"
                element={<WhyMonolithExplorationPage />}
              />
              <Route
                path="/exploration/what-we-do"
                element={<WhatWeDoExplorationPage />}
              />
              <Route
                path="/exploration/hero-a"
                element={<HeroStandalonePreview concept="A" />}
              />
              <Route
                path="/exploration/hero-b"
                element={<HeroStandalonePreview concept="B" />}
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  useEffect(() => {
    const destroyLenis = initLenis();
    return () => {
      destroyLenis?.();
    };
  }, []);

  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
