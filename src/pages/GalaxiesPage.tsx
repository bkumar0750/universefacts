import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { galaxiesData } from '../data/galaxiesData';
import { getPublicGalaxies } from '../lib/api/publicApi';
import type { Galaxy } from '../types';
import { WhereAreWeNav } from '../components/galaxies/WhereAreWeNav';
import { GalaxyHero } from '../components/galaxies/GalaxyHero';
import { GalaxyResearchRadar } from '../components/galaxies/GalaxyResearchRadar';
import { GalaxiesFrontiersStudio } from '../components/galaxies/GalaxiesFrontiersStudio';
import { GalaxyExplorerWithDna } from '../components/galaxies/GalaxyExplorerWithDna';
import { MultiWavelengthInteractive } from '../components/galaxies/MultiWavelengthInteractive';
import { GalaxyTimeMachine } from '../components/galaxies/GalaxyTimeMachine';
import { GalaxyDiscoveries2026 } from '../components/galaxies/GalaxyDiscoveries2026';
import { GalaxyApiDiscoverySection } from '../components/galaxies/GalaxyApiDiscoverySection';
import { GalaxyDefinitionVisualizer } from '../components/galaxies/GalaxyDefinitionVisualizer';
import { GalaxyClassificationLab } from '../components/galaxies/GalaxyClassificationLab';
import { MilkyWay3DCutaway } from '../components/galaxies/MilkyWay3DCutaway';
import { BlackHoleToGalaxyZoom } from '../components/galaxies/BlackHoleToGalaxyZoom';
import { DarkMatterToggleLab } from '../components/galaxies/DarkMatterToggleLab';
import { GalaxyCollisionSim } from '../components/galaxies/GalaxyCollisionSim';
import { CosmicWebInteractive } from '../components/galaxies/CosmicWebInteractive';
import { GalaxyLabSuite } from '../components/galaxies/GalaxyLabSuite';
import { HugeFactCards } from '../components/galaxies/HugeFactCards';
import { GalaxyDiscoveryHistory } from '../components/galaxies/GalaxyDiscoveryHistory';
import { GalaxyQuizAndMissions } from '../components/galaxies/GalaxyQuizAndMissions';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../components/SafeImage';
import { GalaxySearchAndDatabase } from '../components/galaxies/GalaxySearchAndDatabase';
import { CosmicZoomOutFooter } from '../components/galaxies/CosmicZoomOutFooter';
import { RelatedContentSection } from '../components/RelatedContentSection';

export const GalaxiesPage: React.FC = () => {
  const { t } = useTranslation('deep-space');
  const [publishedGalaxies, setPublishedGalaxies] = useState<Galaxy[]>(galaxiesData);

  useEffect(() => {
    getPublicGalaxies()
      .then((list) => {
        if (list.length > 0) setPublishedGalaxies(list);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6 pb-6 text-slate-900 dark:text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-800 dark:selection:text-cyan-200 transition-colors duration-300">
      {/* Top Cosmic Location Nav Bar */}
      <div className="rounded-xl bg-white/90 dark:bg-slate-900/75 border border-slate-200 dark:border-cyan-500/20 py-2.5 px-4 transition-colors">
        <WhereAreWeNav />
      </div>

      <div className="space-y-6">
        
        {/* Cinematic Hero */}
        <GalaxyHero />

        {/* 2026 Research Radar Header Box */}
        <GalaxyResearchRadar />

        {/* 2026 Extragalactic 10 Frontiers Interactive Studio */}
        <GalaxiesFrontiersStudio />

        {/* 1. Galaxy Explorer & GALAXY DNA */}
        <GalaxyExplorerWithDna />

        {/* Live Published Galaxies Directory (Database-Backed) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">
                {t('galaxies.profilesEyebrow')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
                {t('galaxies.profilesTitle')}
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500">{t('galaxies.countSuffix', { count: publishedGalaxies.length })}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {publishedGalaxies.map((g) => (
              <Link
                key={g.id}
                to={`/galaxies/${g.id}`}
                className="glass-panel group rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
              >
                <div className="relative h-44 bg-slate-950 overflow-hidden">
                  <SafeImage src={g.image} fallbackSrc={DEFAULT_COSMIC_FALLBACK} alt={g.name} loading="eager" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950/90 text-cyan-300 border border-cyan-500/30">
                    {g.type}
                  </span>
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300">
                      {g.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-1">{g.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-white/10 text-xs font-mono text-cyan-600 dark:text-cyan-400 font-bold">
                    <span>{g.distance}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 2. Multi-Wavelength Galaxy Inspector */}
        <MultiWavelengthInteractive />

        {/* 3. Galaxy Time Machine */}
        <GalaxyTimeMachine />

        {/* 4. Full 2026 Breakthrough Discoveries Showcase */}
        <GalaxyDiscoveries2026 />

        {/* 5. Live Self-Updating API Discovery Engine */}
        <GalaxyApiDiscoverySection />

        {/* 6. What Is a Galaxy & Physical Layer Visualizer */}
        <GalaxyDefinitionVisualizer />

        {/* 7. Classification Lab: Hubble Tuning Fork & Extended Taxonomy */}
        <GalaxyClassificationLab />

        {/* 8. Milky Way 3D Anatomy & Sgr A* Orbit Simulation */}
        <MilkyWay3DCutaway />

        {/* 9. Black Hole vs Galaxy Scale Zoom */}
        <BlackHoleToGalaxyZoom />

        {/* 10. Dark Matter Halo & Rotation Effect Toggles */}
        <DarkMatterToggleLab />

        {/* 11. Milkdromeda Galaxy Collision Simulator */}
        <GalaxyCollisionSim />

        {/* 12. Cosmic Web Architecture & Large Scale Structure */}
        <CosmicWebInteractive />

        {/* 13. Quantitative Galaxy Lab Suite */}
        <GalaxyLabSuite />

        {/* 14. Mind-Blowing Huge Fact Cards */}
        <HugeFactCards />

        {/* 15. Discovery History, Shapley-Curtis Debate & Myth Busting */}
        <GalaxyDiscoveryHistory />

        {/* 16. Gamified Missions & Knowledge Evaluation Quiz */}
        <GalaxyQuizAndMissions />

        {/* 17. Global Galaxy Search & Telemetry Database */}
        <GalaxySearchAndDatabase />

        {/* 18. Final Perspective Zoom-Out Footer */}
        <CosmicZoomOutFooter />

        <RelatedContentSection
          prev={{ label: 'Nebulae', sub: 'Star-Forming Nurseries', path: '/nebulae' }}
          next={{ label: 'Black Holes', sub: 'Event Horizons & Jets', path: '/black-holes' }}
          relatedPaths={['/black-holes', '/nebulae', '/universe']}
        />
      </div>
    </div>
  );
};
