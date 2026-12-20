import React, { useEffect, useMemo, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calendar,
  Compass,
  Dna,
  Flame,
  Globe,
  Orbit,
  PawPrint,
  RefreshCw,
  Rocket,
  Satellite,
  Search,
  Shuffle,
  Star,
  Sun,
  Telescope,
  Users,
} from 'lucide-react';
import { cosmicStats } from '../data/cosmicStats';
import { missionsData } from '../data/missionsData';
import { randomFacts } from '../data/randomFacts';
import { ATLAS_DIRECTORY_ITEMS } from '../lib/navigationConfig';
import { ApodWidget } from '../components/ApodWidget';
import { AsteroidTrackerWidget } from '../components/AsteroidTrackerWidget';
import { ScienceMediaBadge, type ScienceMediaKind } from '../components/ScienceMediaBadge';
import { getPublicHome, type PublicFact } from '../lib/api/publicApi';
import type { ExtendedMission } from '../types';
import { GalaxySpiralIcon } from '../components/AstronomyIcons';

interface HomePageProps {
  onOpenSearch: (initialQuery?: string) => void;
  onOpenRandomFact: () => void;
}

const PRIMARY_DISCOVERY_CARDS: {
  key: 'earth' | 'solarSystem' | 'species' | 'galaxies' | 'deepSpace' | 'missions';
  title: string;
  eyebrow: string;
  mediaKind: ScienceMediaKind;
  sub: string;
  path: string;
  img: string;
  fallbackImg: string;
}[] = [
  {
    key: 'earth',
    title: 'Earth',
    eyebrow: 'Planetary Home',
    mediaKind: 'Real Photograph',
    sub: 'Interactive 3D Earth digital twin, oceans, atmosphere, satellites, and plate tectonics.',
    path: '/earth',
    img: '/images/planets/earth.webp',
    fallbackImg: '/images/evolution/ch100-earth-horizon.jpg',
  },
  {
    key: 'solarSystem',
    title: 'Solar System',
    eyebrow: 'Orbital Atlas',
    mediaKind: 'Real Photograph',
    sub: 'Eight major planets, dwarf worlds, moons Explorer, and real-time planetary comparisons.',
    path: '/solar-system',
    img: '/images/planets/saturn.webp',
    fallbackImg: '/images/planets/jupiter.webp',
  },
  {
    key: 'species',
    title: 'Species Explorer',
    eyebrow: 'Life on Earth',
    mediaKind: 'Real Photograph',
    sub: 'Animals, plants, fungi, microorganisms, sensory biology, and live GBIF/iNaturalist taxa.',
    path: '/species',
    img: 'https://inaturalist-open-data.s3.amazonaws.com/photos/9225318/medium.jpg',
    fallbackImg: '/images/evolution/ch55-flowering-plants-changing-cretaceous-world.jpg',
  },
  {
    key: 'galaxies',
    title: 'Galaxies',
    eyebrow: 'Extragalactic',
    mediaKind: 'Scientific Observation',
    sub: 'Milky Way 3D structure, Andromeda, dark matter rotation curves, and galaxy merger labs.',
    path: '/galaxies',
    img: '/images/evolution/ch19-andromeda-hubble.jpg',
    fallbackImg: '/images/evolution/ch18-milky-way-spitzer.jpg',
  },
  {
    key: 'deepSpace',
    title: 'Deep Space',
    eyebrow: 'Cosmology',
    mediaKind: 'Scientific Observation',
    sub: 'Observable 93B ly universe, stars, nebulae, black holes, and 5,600+ confirmed exoplanets.',
    path: '/universe',
    img: '/images/evolution/era02-carina-cliffs.jpg',
    fallbackImg: '/images/evolution/ch10-hubble-deep-field.jpg',
  },
  {
    key: 'missions',
    title: 'Space Missions',
    eyebrow: 'Spaceflight',
    mediaKind: 'Real Photograph',
    sub: 'NASA, ESA, ISRO & JAXA active spacecraft, launch timelines, and primary science goals.',
    path: '/missions',
    img: '/images/evolution/ch91-apollo-earthrise.jpg',
    fallbackImg: '/images/missions/chandrayaan-3.webp',
  },
];

const COSMIC_SCALES = [
  { key: 'earth', step: '01', name: 'Earth', span: '12,756 km', summary: 'Habitable rocky world shielded by a dipolar magnetosphere, liquid oceans, and nitrogen-oxygen air.', path: '/earth', cta: 'Explore Earth 3D' },
  { key: 'solarSystem', step: '02', name: 'Solar System', span: '~100+ AU', summary: 'One G-type main-sequence star binding 8 planets, over 290 moons, asteroid belts, and icy Kuiper worlds.', path: '/solar-system', cta: 'Open Orbital Atlas' },
  { key: 'milkyWay', step: '03', name: 'Milky Way', span: '105,700 ly', summary: 'Barred spiral galaxy housing 100–400 billion stars anchored around Sagittarius A*.', path: '/galaxies/milky-way', cta: 'Inspect Milky Way' },
  { key: 'universe', step: '04', name: 'Observable Universe', span: '93 Billion ly', summary: 'Vast cosmic web of galactic filaments, superclusters, and voids expanding after the Big Bang.', path: '/universe', cta: 'Explore Universe' },
];

const POPULAR_TOPIC_SHORTCUTS = [
  { key: 'planets', label: 'Planets Catalog', sub: '8 Worlds + Dwarf Planets', path: '/planets' },
  { key: 'moons', label: 'Moons Explorer', sub: 'Titan, Europa, Enceladus, Io', path: '/moons' },
  { key: 'compare', label: 'Planet Compare', sub: 'Size, Gravity & Orbit Lab', path: '/planet-compare' },
  { key: 'blackHoles', label: 'Black Holes', sub: 'M87*, Sgr A* & Event Horizons', path: '/black-holes' },
  { key: 'nebulae', label: 'Nebulae Gallery', sub: 'Star-Forming Clouds & Pillars', path: '/nebulae' },
  { key: 'exoplanets', label: 'Confirmed Exoplanets', sub: 'Caltech NASA TAP Archive', path: '/exoplanets' },
  { key: 'evolution', label: 'Evolution of Life', sub: 'From Nucleosynthesis to Humans', path: '/evolution' },
  { key: 'facts', label: 'Verified Facts', sub: 'Peer-Reviewed Fact Library', path: '/facts' },
];

const TIMELINE_HIGHLIGHTS = [
  { key: 'bigBang', title: 'Big Bang', time: '13.8 BYA', icon: Flame },
  { key: 'firstStars', title: 'First Stars', time: '200 MYA', icon: Star },
  { key: 'milkyWay', title: 'Milky Way', time: '13.2 BYA', icon: GalaxySpiralIcon },
  { key: 'solarSystem', title: 'Solar System', time: '4.6 BYA', icon: Sun },
  { key: 'earthForms', title: 'Earth Forms', time: '4.5 BYA', icon: Globe },
  { key: 'firstLife', title: 'First Life', time: '3.5 BYA', icon: Dna },
  { key: 'complexEukarya', title: 'Complex Eukarya', time: '1.8 BYA', icon: Atom },
  { key: 'homoSapiens', title: 'Homo Sapiens', time: '300 KYA', icon: Users },
  { key: 'spaceAge', title: 'Space Age', time: 'Present', icon: Satellite },
];

const DIRECTORY_CATEGORIES = ['All', 'Earth & Life', 'Solar System', 'Deep Space', 'Missions', 'Knowledge Base'] as const;

export const HomePage: React.FC<HomePageProps> = ({ onOpenSearch, onOpenRandomFact }) => {
  const { t, i18n } = useTranslation(['homepage', 'navigation', 'common']);
  const isDefaultEn = (i18n.resolvedLanguage || i18n.language || 'en').startsWith('en');

  const [featuredFacts, setFeaturedFacts] = useState<PublicFact[]>([]);
  const [latestMissions, setLatestMissions] = useState<ExtendedMission[]>([]);
  const [heroSettings, setHeroSettings] = useState<Record<string, any>>({});
  const [heroSearchQuery, setHeroSearchQuery] = useState('');
  const [factIndex, setFactIndex] = useState(0);
  const [directoryCategory, setDirectoryCategory] = useState<string>('All');
  const [directoryFilter, setDirectoryFilter] = useState('');
  const [orbitPaused, setOrbitPaused] = useState(false);

  useEffect(() => {
    getPublicHome()
      .then((res) => {
        if (res.featuredFacts.length > 0) setFeaturedFacts(res.featuredFacts);
        if (res.latestMissions.length > 0) setLatestMissions(res.latestMissions);
        if (res.settings) setHeroSettings(res.settings);
      })
      .catch(() => { });
  }, []);

  const factPool = useMemo(() => {
    if (featuredFacts.length > 0) return featuredFacts;
    return randomFacts.map((rf) => ({
      id: rf.id,
      fact: rf.fact,
      category: rf.category,
      source: { name: rf.source.name, url: rf.source.url },
    }));
  }, [featuredFacts]);

  const activeRandomFact = factPool[factIndex % factPool.length];

  const handleNextFact = () => {
    if (factPool.length <= 1) return;
    setFactIndex((prev) => (prev + 1) % factPool.length);
  };

  const filteredDirectory = useMemo(() => {
    const q = directoryFilter.trim().toLowerCase();
    return ATLAS_DIRECTORY_ITEMS.filter((item) => {
      if (directoryCategory !== 'All' && item.category !== directoryCategory) return false;
      if (!q) return true;
      const localizedTitle = item.footerKey
        ? t(`navigation:footerLinks.${item.footerKey}`, { defaultValue: item.title })
        : item.title;
      const localizedDesc = item.navKey
        ? t(`navigation:items.${item.navKey}.desc`, { defaultValue: item.description })
        : item.description;
      return (
        item.title.toLowerCase().includes(q) ||
        localizedTitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        localizedDesc.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
      );
    });
  }, [directoryCategory, directoryFilter, t]);

  const announcement =
    typeof heroSettings.announcementBanner === 'string' ? heroSettings.announcementBanner.trim() : '';

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenSearch(heroSearchQuery.trim());
  };

  return (
    <div className="space-y-0 pb-6 overflow-x-hidden">
      {/* Optional Admin Announcement */}
      {announcement && (
        <div className="atlas-container pt-20 sm:pt-24">
          <div className="rounded-xl px-4 py-2 bg-sky-500/10 border border-sky-500/25 text-xs font-mono text-sky-800 dark:text-sky-200 text-center">
            {announcement}
          </div>
        </div>
      )}

      {/* ── 1. HERO DISCOVERY SECTION ─────────────────────────────────────────── */}
      <section className={`relative ${announcement ? 'pt-4' : 'pt-[4.75rem] sm:pt-20'} pb-6 sm:pb-8 overflow-hidden`}>
        <div className="atlas-container grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* LEFT: Editorial Typography, Global Search Bar & Primary Actions */}
          <div className="lg:col-span-6 min-w-0 space-y-4">
            <div className="eyebrow">
              <Orbit className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
              <span>{t('homepage:eyebrow')}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 dark:text-white tracking-tight leading-[1.08]">
                {isDefaultEn && heroSettings.heroHeadline ? (
                  heroSettings.heroHeadline
                ) : (
                  <>
                    {t('homepage:hero.titleStart')}{' '}
                    <span className="text-gradient-cosmic">{t('homepage:hero.titleHighlight')}</span>
                  </>
                )}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                {isDefaultEn && heroSettings.heroDescription
                  ? heroSettings.heroDescription
                  : t('homepage:hero.description')}
              </p>
            </div>

            {/* Prominent Hero Global Search */}
            <form onSubmit={handleHeroSearchSubmit} className="max-w-xl space-y-2">
              <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/90 shadow-md focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/20">
                <Search className="w-4 h-4 text-sky-600 dark:text-sky-400 ms-2.5 shrink-0" />
                <input
                  type="search"
                  value={heroSearchQuery}
                  onChange={(e) => setHeroSearchQuery(e.target.value)}
                  placeholder={t('homepage:hero.searchPlaceholder')}
                  aria-label={t('homepage:hero.searchButton')}
                  className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 outline-none py-2"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors shrink-0"
                >
                  {t('common:actions.search')}
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span>{t('common:searchModal.suggestedTopics')}:</span>
                {['Mars', 'Tiger', 'James Webb', 'Andromeda', 'Black Holes'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => onOpenSearch(term)}
                    className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 text-slate-700 dark:text-slate-300"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </form>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                to="/solar-system"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors shadow-sm"
              >
                <span>{t('homepage:hero.ctaExplorePlanets')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.75} />
              </Link>

              <Link
                to="/earth"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 glass-button"
              >
                <Globe className="w-4 h-4 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
                <span>{t('homepage:hero.ctaEarth3D')}</span>
              </Link>

              <Link
                to="/species"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/15 transition-colors"
              >
                <PawPrint className="w-4 h-4" strokeWidth={1.75} />
                <span>{t('navigation:groups.species')}</span>
              </Link>

              <button
                type="button"
                onClick={onOpenRandomFact}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-amber-800 dark:text-amber-300 border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/15 transition-colors"
              >
                <Shuffle className="w-4 h-4" strokeWidth={1.75} />
                <span>{t('homepage:hero.ctaRandomFact')}</span>
              </button>
            </div>

            {/* Key Astronomical Scale Metrics */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1 max-w-lg">
              {[
                { val: '2 Trillion', label: t('common:footer.galaxiesStat') },
                { val: '93B ly', label: t('homepage:scales.items.universe.span') },
                { val: '5,600+', label: t('common:footer.exoplanetsStat') },
              ].map((s) => (
                <div
                  key={s.label}
                  className="px-2.5 sm:px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 min-w-0"
                >
                  <span dir="ltr" className="font-mono font-bold text-xs sm:text-sm text-sky-700 dark:text-sky-300 block truncate">
                    {s.val}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 block truncate">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Interactive Earth Visual + Live Universe Statistics Card */}
          <div className="lg:col-span-6 min-w-0 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center gap-5">
            <div className="flex flex-col items-center gap-2.5 shrink-0">
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 flex items-center justify-center my-2 sm:my-0">
                <div
                  className={`absolute inset-[-12px] rounded-full border border-sky-500/20 border-dashed pointer-events-none ${orbitPaused ? '' : 'animate-spin-slower'}`}
                />
                <div className="absolute inset-[-22px] rounded-full border border-slate-300/30 dark:border-slate-700/40 pointer-events-none" />

                <div
                  className="w-full h-full rounded-full relative z-10 border border-sky-500/30 shadow-xl overflow-hidden bg-slate-950"
                >
                  <SafeImage
                    src="/images/planets/earth.webp"
                    fallbackSrc="/images/evolution/ch100-earth-horizon.jpg"
                    alt="Real orbital photograph of Planet Earth"
                    className="w-full h-full object-cover scale-110"
                  />
                </div>

                {/* Orbiting Moon */}
                <div
                  className="absolute z-20 pointer-events-none"
                  style={{
                    width: '112%',
                    height: '112%',
                    animation: 'orbit-rotate 22s linear infinite',
                    animationPlayState: orbitPaused ? 'paused' : 'running',
                  }}
                >
                  <div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden shadow-md border border-white/30 bg-slate-900"
                  >
                    <SafeImage
                      src="/images/planets/ceres.webp"
                      fallbackSrc="/images/planets/mercury.webp"
                      alt="Natural satellite orbiting Earth"
                      className="w-full h-full object-cover scale-110"
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ScienceMediaBadge kind="Real Photograph" source="NASA" compact className="!bg-slate-900/90" />
                <button
                  type="button"
                  onClick={() => setOrbitPaused((p) => !p)}
                  className="px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700 text-[10px] font-mono text-slate-600 dark:text-slate-300 hover:border-sky-500/40"
                >
                  {orbitPaused ? t('common:actions.open') : '⏸'}
                </button>
              </div>
            </div>

            <aside className="w-full sm:w-72 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-5 shadow-lg space-y-3.5">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
                    {t('common:footer.cosmicAgeStat')}
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 font-semibold">
                  {t('common:media.measured')}
                </span>
              </div>

              <div className="space-y-3">
                {cosmicStats.slice(0, 4).map((stat) => (
                  <div key={stat.id} className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase truncate">
                        {stat.label}
                      </p>
                      <p dir="ltr" className="font-mono font-bold text-slate-900 dark:text-white text-sm">
                        {stat.value}{' '}
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal">
                          {stat.unit}
                        </span>
                      </p>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20 shrink-0">
                      {t(`common:media.${stat.statusLabel.toLowerCase()}`, { defaultValue: stat.statusLabel })}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/universe"
                className="flex items-center justify-between pt-2.5 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline font-semibold"
              >
                <span>{t('common:actions.viewAll')}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={1.75} />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── 2. SIX LARGE VISUAL EXPLORATION DOMAINS ───────────────────────────── */}
      <section className="py-5 sm:py-7 atlas-container space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono text-sky-600 dark:text-sky-400 uppercase tracking-wider font-semibold">
              {t('homepage:discovery.eyebrow')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              {t('homepage:discovery.title')}
            </h2>
          </div>
          <Link
            to="/facts"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 hover:bg-amber-500/15 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>{t('navigation:footerLinks.facts')}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {PRIMARY_DISCOVERY_CARDS.map((card) => (
            <Link
              key={card.path}
              to={card.path}
              className="group rounded-2xl overflow-hidden relative border border-slate-200 dark:border-slate-800 flex flex-col h-48 sm:h-52 bg-slate-950 transition-all hover:border-sky-500/60 hover:shadow-lg shadow-sm"
            >
              <SafeImage
                src={card.img}
                fallbackSrc={card.fallbackImg}
                alt={t(`homepage:discovery.cards.${card.key}.title`, { defaultValue: card.title })}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/20" />

              <div className="relative z-10 p-3.5 sm:p-4 flex items-center justify-between gap-2">
                <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-slate-950/85 text-sky-200 border border-sky-400/30 backdrop-blur-xs">
                  {t(`homepage:discovery.cards.${card.key}.eyebrow`, { defaultValue: card.eyebrow })}
                </span>
                <ScienceMediaBadge kind={card.mediaKind} compact />
              </div>

              <div className="relative z-10 mt-auto p-3.5 sm:p-4 pt-0 space-y-1">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-sky-300 transition-colors">
                      {t(`homepage:discovery.cards.${card.key}.title`, { defaultValue: card.title })}
                    </h3>
                    <p className="text-xs text-slate-200/90 mt-0.5 line-clamp-2 leading-snug">
                      {t(`homepage:discovery.cards.${card.key}.sub`, { defaultValue: card.sub })}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-200 group-hover:text-sky-300 shrink-0 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── 3. EXPLORE BY SCALE ── */}
      <section className="py-5 sm:py-7 atlas-container space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono text-sky-600 dark:text-sky-400 uppercase tracking-wider font-semibold">
              {t('homepage:scales.eyebrow')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              {t('homepage:scales.title')}
            </h2>
          </div>
          <Link to="/universe" className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline font-semibold inline-flex items-center gap-1">
            <span>{t('navigation:items.universe.label')}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {COSMIC_SCALES.map((scale) => (
            <Link
              key={scale.name}
              to={scale.path}
              className="group rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/45 p-4 sm:p-5 flex flex-col justify-between space-y-3 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                    {scale.step}
                  </span>
                  <span className="text-sky-700 dark:text-sky-300 font-bold">
                    {t(`homepage:scales.items.${scale.key}.span`, { defaultValue: scale.span })}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {t(`homepage:scales.items.${scale.key}.name`, { defaultValue: scale.name })}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t(`homepage:scales.items.${scale.key}.summary`, { defaultValue: scale.summary })}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-sky-600 dark:text-sky-400">
                <span>{t(`homepage:scales.items.${scale.key}.cta`, { defaultValue: scale.cta })}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform rtl:rotate-180" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── 4. FEATURED DISCOVERIES, NASA WIDGETS & POPULAR TOPICS ────────────── */}
      <section className="py-5 sm:py-7 atlas-container space-y-5">
        <ApodWidget />
        <AsteroidTrackerWidget />

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              <span>{t('homepage:shortcuts.title')}</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {POPULAR_TOPIC_SHORTCUTS.map((topic) => (
              <Link
                key={topic.path}
                to={topic.path}
                className="p-3.5 rounded-xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/45 transition-colors flex flex-col justify-between gap-1"
              >
                <span className="font-display font-bold text-sm text-slate-900 dark:text-white">
                  {t(`homepage:shortcuts.items.${topic.key}.label`, { defaultValue: topic.label })}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                  {t(`homepage:shortcuts.items.${topic.key}.sub`, { defaultValue: topic.sub })}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Interactive Random Facts + Latest Missions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-5 min-w-0 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-amber-700 dark:text-amber-300 uppercase">
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>{t('homepage:spotlight.title')}</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/25">
                  {activeRandomFact.category}
                </span>
              </div>

              <blockquote className="text-base sm:text-lg font-display font-medium text-slate-900 dark:text-white leading-relaxed">
                "{activeRandomFact.fact}"
              </blockquote>

              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[10px]">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 uppercase block">{t('common:media.verified')}</span>
                  <span className="text-slate-900 dark:text-white font-bold">Peer-Reviewed</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 uppercase block">{t('common:media.sourceLabel')}</span>
                  <span className="text-sky-700 dark:text-sky-300 font-bold truncate block">{activeRandomFact.source.name}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
              <a
                href={activeRandomFact.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline block"
              >
                {t('common:media.sourceLabel')}: {activeRandomFact.source.name} ↗
              </a>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleNextFact}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-600 hover:bg-amber-500 text-white transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{t('homepage:spotlight.nextFact')}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenRandomFact}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500/40"
                >
                  <span>{t('homepage:spotlight.openLibrary')}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between space-y-3.5">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                <Rocket className="w-5 h-5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
                <span>{t('homepage:missions.title')}</span>
              </h2>
              <Link to="/missions" className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline font-semibold">
                {t('homepage:missions.viewAll')} →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(latestMissions.length > 0 ? latestMissions.slice(0, 4) : missionsData.slice(0, 4)).map((m) => (
                <Link
                  key={m.id}
                  to={`/missions/${m.id}`}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 transition-colors flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                    <span className="font-bold text-sky-700 dark:text-sky-300">{m.agency}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full border ${m.status === 'Active'
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30'
                        : 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/30'
                        }`}
                    >
                      {m.status}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">{m.name}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-0.5">{m.description}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500 pt-1 min-w-0">
                    <Calendar className="w-3 h-3 shrink-0" />
                    <span className="truncate">{m.launchDate} · {m.destination}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── TIMELINE RIBBON ───────────────────────────────────────────────────── */}
      <section className="py-5 sm:py-7 atlas-container space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono text-amber-600 dark:text-amber-400 uppercase tracking-wider font-semibold">
              {t('homepage:timeline.eyebrow')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-1">
              {t('homepage:timeline.title')}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/evolution" className="text-xs font-mono text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 font-semibold">
              <span>{t('navigation:items.evolutionOfLife.label')}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={1.75} />
            </Link>
            <Link to="/timeline" className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 font-semibold">
              <span>{t('homepage:timeline.cta')}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-4 sm:p-6">
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-4 relative">
            <div className="hidden lg:block absolute inset-x-6 top-5 h-px bg-slate-200 dark:bg-slate-800 z-0" />
            {TIMELINE_HIGHLIGHTS.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.title} className="relative z-10 flex flex-col items-center text-center space-y-2 px-1">
                  <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-sky-600 dark:text-sky-400">
                    <IconComp className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white font-display">
                      {t(`homepage:timeline.nodes.${item.key}`, { defaultValue: item.title })}
                    </p>
                    <p dir="ltr" className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{item.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── 8. COMPLETE SEARCHABLE ATLAS DIRECTORY ────────────────────────────── */}
      <section className="py-5 sm:py-7 atlas-container space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-sky-600 dark:text-sky-400 uppercase tracking-wider font-semibold">
              {t('homepage:directory.eyebrow')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-1 flex items-center gap-2">
              <Telescope className="w-6 h-6 text-sky-600 dark:text-sky-400" />
              <span>{t('homepage:directory.title')}</span>
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={directoryFilter}
              onChange={(e) => setDirectoryFilter(e.target.value)}
              placeholder={t('homepage:directory.searchPlaceholder')}
              aria-label={t('homepage:directory.searchPlaceholder')}
              className="w-full ps-9 pe-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs outline-none focus:border-sky-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DIRECTORY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setDirectoryCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${directoryCategory === cat
                ? 'bg-sky-600 text-white font-semibold'
                : 'bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-sky-500/40'
                }`}
            >
              {t(`homepage:directory.categories.${cat}`, { defaultValue: cat })}
            </button>
          ))}
        </div>

        {filteredDirectory.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 space-y-2">
            <p>{t('homepage:directory.empty')}</p>
            <button
              type="button"
              onClick={() => {
                setDirectoryCategory('All');
                setDirectoryFilter('');
              }}
              className="px-3.5 py-1.5 rounded-xl bg-sky-600 text-white text-xs font-semibold"
            >
              {t('homepage:directory.reset')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredDirectory.map((entry) => {
              const IconComp = entry.icon;
              const entryTitle = entry.footerKey
                ? t(`navigation:footerLinks.${entry.footerKey}`, { defaultValue: entry.title })
                : entry.navKey
                  ? t(`navigation:items.${entry.navKey}.label`, { defaultValue: entry.title })
                  : entry.title;
              const entryDesc = entry.navKey
                ? t(`navigation:items.${entry.navKey}.desc`, { defaultValue: entry.description })
                : entry.description;
              return (
                <Link
                  key={entry.path}
                  to={entry.path}
                  className="group p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/50 transition-colors flex flex-col justify-between space-y-2.5"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase text-sky-700 dark:text-sky-300 font-semibold">
                        <IconComp className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>{t(`homepage:directory.categories.${entry.category}`, { defaultValue: entry.category })}</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-500 transition-colors rtl:rotate-180" />
                    </div>
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400">
                      {entryTitle}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{entryDesc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
