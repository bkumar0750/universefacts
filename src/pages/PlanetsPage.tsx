import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { planetsData } from '../data/planetsData';
import { getPublicPlanets } from '../lib/api/publicApi';
import type { Planet } from '../types';
import { ArrowRight, Box, Disc, GitCompare } from 'lucide-react';
import { SolarSystemScaleDiagram } from '../components/diagrams/SolarSystemScaleDiagram';
import { ScienceMediaBadge } from '../components/ScienceMediaBadge';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../components/SafeImage';

export const PlanetsPage: React.FC = () => {
  const [planets, setPlanets] = useState<Planet[]>(planetsData);
  const [filterType, setFilterType] = useState<string>('All');

  useEffect(() => {
    getPublicPlanets('All')
      .then((list) => {
        if (list.length > 0) setPlanets(list);
      })
      .catch(() => { });
  }, []);

  const categories = ['All', 'Terrestrial', 'Gas Giant', 'Ice Giant', 'Dwarf Planet'];

  const filteredPlanets = planets.filter((p) =>
    filterType === 'All' ? true : p.type === filterType
  );

  return (
    <div className="space-y-8 pb-8">
      {/* Header & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="eyebrow">
            <Disc className="w-3.5 h-3.5" />
            <span>SOLAR SYSTEM CATALOG &amp; PLANETARY PROFILES</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
            Planets &amp; Dwarf Worlds
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
            Explore world profiles, physical &amp; orbital parameters, interior cross-sections, and interactive 3D WebGL models across our planetary system.
          </p>
        </div>

        <Link
          to="/planet-compare"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-sky-600 hover:bg-sky-500 text-white transition-colors shadow-sm self-start md:self-auto shrink-0"
        >
          <GitCompare className="w-4 h-4" />
          <span>Compare Worlds Lab</span>
        </Link>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterType(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${filterType === cat
              ? 'bg-sky-600 text-white font-bold'
              : 'glass-button text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            {cat} {cat === 'All' ? `(${planets.length})` : ''}
          </button>
        ))}
      </div>

      {/* Planet Tiles Grid */}
      {filteredPlanets.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center space-y-3 border border-slate-200 dark:border-white/10">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            No planets matched "{filterType}".
          </p>
          <button
            type="button"
            onClick={() => setFilterType('All')}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 text-white hover:bg-sky-500"
          >
            Show All Planets
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPlanets.map((planet) => (
          <Link
            key={planet.id}
            to={planet.id === 'earth' ? '/earth' : `/planets/${planet.id}`}
            className="glass-panel group rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 hover:border-sky-500/50 flex flex-col justify-between transition-colors"
          >
            <div className="relative h-44 overflow-hidden bg-slate-950">
              <SafeImage
                src={planet.image}
                fallbackSrc={DEFAULT_COSMIC_FALLBACK}
                alt={`${planet.name} planetary view`}
                loading="lazy"
                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                <ScienceMediaBadge kind="Real Photograph" source="NASA" compact />
                <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-300 bg-slate-950/85 px-2 py-0.5 rounded-md border border-emerald-500/35">
                  <Box className="w-3 h-3 text-emerald-400" />
                  <span>3D</span>
                </span>
              </div>

              <div className="absolute bottom-3 left-4 right-4 z-10">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-sky-300 transition-colors">
                    {planet.name}
                  </h3>
                  <span className="text-[10px] font-mono text-sky-300 px-2 py-0.5 rounded bg-slate-950/75 border border-sky-500/30">
                    {planet.type}
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-sans line-clamp-1 mt-0.5">{planet.subtitle}</p>
              </div>
            </div>

            <div className="p-5 space-y-3.5 flex-1 flex flex-col justify-between">
              <p className="text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed line-clamp-2">
                {planet.summary}
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono p-3 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400">
                <div>
                  <span className="block text-[10px] text-slate-500 uppercase">Diameter</span>
                  <strong className="text-slate-900 dark:text-white">{planet.physical.diameter}</strong>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500 uppercase">Distance</span>
                  <strong className="text-sky-700 dark:text-sky-300">{planet.orbit.distanceFromSun}</strong>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500 uppercase">Day Length</span>
                  <strong className="text-slate-900 dark:text-white">{planet.orbit.dayLength}</strong>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500 uppercase">Moons</span>
                  <strong className="text-emerald-700 dark:text-emerald-300">{planet.moonCount}</strong>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-sky-600 dark:text-sky-400 font-semibold pt-1">
                <span>Inspect 3D Model &amp; Profile</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
      )}

      {/* Comparative Planetary Interiors & Orbital Motion Diagram */}
      <SolarSystemScaleDiagram />
    </div>
  );
};
