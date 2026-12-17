import { Suspense, lazy, useEffect, useState, type MouseEvent } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { Analytics, track } from '@vercel/analytics/react';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { RandomFactDrawer } from './components/RandomFactDrawer';
import { BackToTopButton } from './components/BackToTopButton';
import { Breadcrumbs } from './components/Breadcrumbs';
import { ErrorBoundary } from './components/ErrorBoundary';
import { NetworkStatusBanner } from './components/NetworkStatusBanner';
import { trackPublicEvent } from './lib/api/publicApi';

// Code-split pages for fast initial load
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const FactsPage = lazy(() => import('./pages/FactsPage').then((m) => ({ default: m.FactsPage })));
const EarthPage = lazy(() => import('./pages/EarthPage').then((m) => ({ default: m.EarthPage })));
const SolarSystemPage = lazy(() => import('./pages/SolarSystemPage').then((m) => ({ default: m.SolarSystemPage })));
const PlanetsPage = lazy(() => import('./pages/PlanetsPage').then((m) => ({ default: m.PlanetsPage })));
const PlanetDetailPage = lazy(() => import('./pages/PlanetDetailPage').then((m) => ({ default: m.PlanetDetailPage })));
const MoonsPage = lazy(() => import('./pages/MoonsPage').then((m) => ({ default: m.MoonsPage })));
const StarsPage = lazy(() => import('./pages/StarsPage').then((m) => ({ default: m.StarsPage })));
const GalaxiesPage = lazy(() => import('./pages/GalaxiesPage').then((m) => ({ default: m.GalaxiesPage })));
const GalaxyDetailPage = lazy(() => import('./pages/GalaxyDetailPage').then((m) => ({ default: m.GalaxyDetailPage })));
const BlackHolesPage = lazy(() => import('./pages/BlackHolesPage').then((m) => ({ default: m.BlackHolesPage })));
const ExoplanetsPage = lazy(() => import('./pages/ExoplanetsPage').then((m) => ({ default: m.ExoplanetsPage })));
const NebulaePage = lazy(() => import('./pages/NebulaePage').then((m) => ({ default: m.NebulaePage })));
const MissionsPage = lazy(() => import('./pages/MissionsPage').then((m) => ({ default: m.MissionsPage })));
const MissionDetailPage = lazy(() => import('./pages/MissionDetailPage').then((m) => ({ default: m.MissionDetailPage })));
const UniversePage = lazy(() => import('./pages/UniversePage').then((m) => ({ default: m.UniversePage })));
const TimelinePage = lazy(() => import('./pages/TimelinePage').then((m) => ({ default: m.TimelinePage })));
const EvolutionPage = lazy(() => import('./pages/EvolutionPage').then((m) => ({ default: m.EvolutionPage })));
const EvolutionOfEverythingPage = lazy(() =>
  import('./pages/EvolutionOfEverythingPage').then((m) => ({ default: m.EvolutionOfEverythingPage })),
);
const EvolutionChapterPage = lazy(() =>
  import('./pages/EvolutionChapterPage').then((m) => ({ default: m.EvolutionChapterPage })),
);
const SpeciesPage = lazy(() => import('./pages/SpeciesPage').then((m) => ({ default: m.SpeciesPage })));
const SpeciesDetailPage = lazy(() => import('./pages/SpeciesDetailPage').then((m) => ({ default: m.SpeciesDetailPage })));
const MultiversePage = lazy(() => import('./pages/MultiversePage').then((m) => ({ default: m.MultiversePage })));
const ComparePage = lazy(() => import('./pages/ComparePage').then((m) => ({ default: m.ComparePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const SourcesPage = lazy(() => import('./pages/SourcesPage').then((m) => ({ default: m.SourcesPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

// Completely separate lazy-loaded Admin Bundle
const AdminRouter = lazy(() => import('./admin/AdminRouter'));

const ROUTE_TITLES: Record<string, string> = {
  '/': 'UniverseFacts | Interactive Cosmic Atlas & Space Mission Explorer',
  '/facts': 'Verified Astronomy Facts | UniverseFacts',
  '/earth': 'Planet Earth 3D & Planetary Science | UniverseFacts',
  '/solar-system': 'Solar System Orbital Atlas | UniverseFacts',
  '/planets': 'Planets & Dwarf Worlds Catalog | UniverseFacts',
  '/planet-compare': 'Planet Comparison Tool | UniverseFacts',
  '/moons': 'Planetary Moons Explorer | UniverseFacts',
  '/stars': 'Stars & Stellar Evolution | UniverseFacts',
  '/galaxies': 'Galaxies & Extragalactic Atlas | UniverseFacts',
  '/black-holes': 'Black Holes Archive | UniverseFacts',
  '/exoplanets': 'Confirmed Exoplanets Catalog | UniverseFacts',
  '/nebulae': 'Nebulae & Stellar Nurseries | UniverseFacts',
  '/missions': 'NASA, ESA & ISRO Space Missions | UniverseFacts',
  '/universe': 'Observable Universe & Cosmology | UniverseFacts',
  '/timeline': '13.8 Billion Year Cosmic Timeline | UniverseFacts',
  '/evolution': 'Cosmic & Biological Evolution on Earth | UniverseFacts',
  '/evolution-of-everything': 'Evolution of Everything | 13.8B Year Documentary | UniverseFacts',
  '/evolution-of-everything/all': 'All 100 Chapters — Evolution of Everything | UniverseFacts',
  '/species': 'Species Explorer — Discover Life on Earth | UniverseFacts',
  '/multiverse': 'Multiverse Hypotheses | UniverseFacts',
  '/about': 'About UniverseFacts | Interactive Cosmic Atlas',
  '/sources': 'Verified Scientific Sources | UniverseFacts',
  '/contact': 'Contact UniverseFacts | Scientific Inquiries',
  '/privacy': 'Privacy Policy | UniverseFacts',
  '/terms': 'Terms of Use | UniverseFacts',
  '/disclaimer': 'Scientific Disclaimer | UniverseFacts',
  '/credits': 'Image & Telemetry Credits | UniverseFacts',
};

function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6 animate-pulse">
      <div className="h-6 w-48 rounded-full bg-cyan-500/20" />
      <div className="h-12 w-2/3 rounded-2xl bg-slate-200 dark:bg-slate-800/70" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800/60" />
        <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800/60" />
        <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800/60" />
      </div>
    </div>
  );
}

function PublicAppShell() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchSeedQuery, setSearchSeedQuery] = useState('');
  const [isRandomFactOpen, setIsRandomFactOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  const openSearch = (initialQuery = '') => {
    setSearchSeedQuery(initialQuery);
    setIsSearchOpen(true);
  };

  useEffect(() => {
    const title = ROUTE_TITLES[location.pathname] || 'UniverseFacts | Interactive Cosmic Atlas';
    document.title = title;
    if (location.hash) {
      const targetId = location.hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.scrollTo(0, 0);
    }
    trackPublicEvent({ eventType: 'pageview', path: location.pathname });
  }, [location.pathname, location.hash]);

  const handleExternalLinkClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest('a[href]');
    if (!(link instanceof HTMLAnchorElement)) return;

    const url = new URL(link.href);
    if ((url.protocol !== 'http:' && url.protocol !== 'https:') || url.origin === window.location.origin) return;

    const socialDomains = ['facebook.com', 'instagram.com', 'linkedin.com', 'tiktok.com', 'twitter.com', 'x.com', 'youtube.com'];
    const socialDomain = socialDomains.find((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`));

    track(socialDomain ? 'Social Link Click' : 'External Link Click', {
      domain: socialDomain ?? url.hostname,
      page: location.pathname,
    });
  };

  return (
    <div
      className="min-h-screen bg-slate-50 dark:bg-[#020408] text-slate-900 dark:text-slate-200 transition-colors duration-300 relative overflow-x-hidden"
      onClickCapture={handleExternalLinkClick}
    >
      <Analytics route={location.pathname} path={location.pathname} />

      <div className="stars-bg" />

      <Header
        onOpenSearch={openSearch}
        onOpenRandomFact={() => setIsRandomFactOpen(true)}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main className={isHome ? 'relative z-10 w-full overflow-x-hidden' : 'relative z-10 atlas-container pt-[calc(5rem+env(safe-area-inset-top))] sm:pt-[calc(6rem+env(safe-area-inset-top))] pb-8 overflow-x-hidden'}>
        {!isHome && <Breadcrumbs />}
        <ErrorBoundary>
          <Suspense fallback={<PageSkeleton />}>
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    onOpenSearch={openSearch}
                    onOpenRandomFact={() => setIsRandomFactOpen(true)}
                  />
                }
              />
              <Route path="/facts" element={<FactsPage />} />
              <Route path="/earth" element={<EarthPage />} />
              <Route path="/solar-system" element={<SolarSystemPage />} />
              <Route path="/planets" element={<PlanetsPage />} />
              <Route path="/planets/:planetId" element={<PlanetDetailPage />} />
              <Route path="/planet-compare" element={<ComparePage />} />
              <Route path="/moons" element={<MoonsPage />} />
              <Route path="/stars" element={<StarsPage />} />
              <Route path="/galaxies" element={<GalaxiesPage />} />
              <Route path="/galaxies/:galaxyId" element={<GalaxyDetailPage />} />
              <Route path="/black-holes" element={<BlackHolesPage />} />
              <Route path="/exoplanets" element={<ExoplanetsPage />} />
              <Route path="/nebulae" element={<NebulaePage />} />
              <Route path="/missions" element={<MissionsPage />} />
              <Route path="/missions/:missionId" element={<MissionDetailPage />} />
              <Route path="/universe" element={<UniversePage />} />
              <Route path="/timeline" element={<TimelinePage />} />
              <Route path="/evolution" element={<EvolutionPage />} />
              <Route path="/evolution-of-everything" element={<EvolutionOfEverythingPage />} />
              <Route path="/evolution-of-everything/all" element={<EvolutionOfEverythingPage />} />
              <Route path="/evolution-of-everything/:chapterSlug" element={<EvolutionChapterPage />} />
              <Route path="/species" element={<SpeciesPage />} />
              <Route path="/species/:slug" element={<SpeciesDetailPage />} />
              <Route path="/multiverse" element={<MultiversePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/sources" element={<SourcesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<LegalPage section="privacy" />} />
              <Route path="/terms" element={<LegalPage section="terms" />} />
              <Route path="/disclaimer" element={<LegalPage section="disclaimer" />} />
              <Route path="/credits" element={<LegalPage section="credits" />} />
              <Route path="*" element={<NotFoundPage onOpenSearch={() => openSearch()} />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />

      <BackToTopButton />

      <SearchModal
        isOpen={isSearchOpen}
        initialQuery={searchSeedQuery}
        onClose={() => setIsSearchOpen(false)}
      />
      <RandomFactDrawer isOpen={isRandomFactOpen} onClose={() => setIsRandomFactOpen(false)} />
      <NetworkStatusBanner />
    </div>
  );
}

function RootRouter() {
  const location = useLocation();
  const isAdminRoute =
    location.pathname === '/universefactcontrol' ||
    location.pathname === '/admin' ||
    (location.pathname.startsWith('/admin/') && location.pathname !== '/admin/login');

  if (isAdminRoute) {
    return (
      <ErrorBoundary>
        <Suspense fallback={<PageSkeleton />}>
          <AdminRouter />
        </Suspense>
        <NetworkStatusBanner />
      </ErrorBoundary>
    );
  }

  return <PublicAppShell />;
}

export function App() {
  return (
    <ThemeProvider>
      <Router>
        <RootRouter />
      </Router>
    </ThemeProvider>
  );
}

export default App;
