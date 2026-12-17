import React, { useEffect, useMemo, useState } from 'react';
import { planetsData } from '../data/planetsData';
import { getPublicPlanets } from '../lib/api/publicApi';
import type { Planet } from '../types';
import { BarChart3, Check, GitCompare, Plus, Ruler, X } from 'lucide-react';
import { SafeImage, DEFAULT_COSMIC_FALLBACK } from './SafeImage';

/** Extract leading numeric diameter in km from formatted metric strings */
function parseNumericKm(val?: string): number {
  if (!val) return 1000;
  const cleaned = val.replace(/,/g, '');
  const match = cleaned.match(/~?\s*(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : 1000;
}

/** Extract surface gravity in m/s^2 */
function parseGravity(val?: string): number {
  if (!val) return 0;
  const match = val.replace(/,/g, '').match(/~?\s*(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : 0;
}

/** Extract mean solar distance in AU */
function parseDistanceAu(val?: string): number {
  if (!val) return 0;
  const match = val.match(/(\d+(?:\.\d+)?)\s*AU/i);
  return match ? Number(match[1]) : 0;
}

export const PlanetCompareTool: React.FC = () => {
  const [worlds, setWorlds] = useState<Planet[]>(planetsData);
  const [selectedIds, setSelectedIds] = useState<string[]>(['earth', 'mars', 'jupiter', 'pluto']);

  useEffect(() => {
    getPublicPlanets('All')
      .then((list) => {
        if (list.length > 0) {
          const merged = list.map((remote) => {
            const base = planetsData.find((b) => b.id.toLowerCase() === remote.id.toLowerCase());
            return base
              ? {
                  ...base,
                  ...remote,
                  image: remote.image?.startsWith('/images/planets/') ? remote.image : base.image,
                  physical: { ...base.physical, ...remote.physical },
                  orbit: { ...base.orbit, ...remote.orbit },
                }
              : remote;
          });
          const seen = new Set(merged.map((m) => m.id.toLowerCase()));
          for (const base of planetsData) {
            if (!seen.has(base.id.toLowerCase())) merged.push(base);
          }
          merged.sort((a, b) => (a.solarOrder ?? 99) - (b.solarOrder ?? 99));
          setWorlds(merged);
        }
      })
      .catch(() => {});
  }, []);

  const togglePlanet = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 2) {
        setSelectedIds(selectedIds.filter((p) => p !== id));
      }
    } else if (selectedIds.length < 4) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectedPlanets: Planet[] = useMemo(
    () => selectedIds.map((id) => worlds.find((p) => p.id === id)).filter(Boolean) as Planet[],
    [selectedIds, worlds],
  );

  const maxDiameter = useMemo(
    () => Math.max(1, ...selectedPlanets.map((p) => parseNumericKm(p.physical.diameter))),
    [selectedPlanets],
  );
  const maxGravity = useMemo(
    () => Math.max(1, ...selectedPlanets.map((p) => parseGravity(p.physical.gravity))),
    [selectedPlanets],
  );
  const maxAu = useMemo(
    () => Math.max(0.1, ...selectedPlanets.map((p) => parseDistanceAu(p.orbit.distanceFromSun))),
    [selectedPlanets],
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl glass-panel border border-slate-200 dark:border-white/10 p-5 sm:p-6 space-y-6">
        <div>
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GitCompare className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            <span>Compare Worlds Lab (All 13 Solar System Bodies)</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-sans mt-1">
            Select between 2 and 4 planets or dwarf planets to inspect relative scale, mass, gravity, solar distance, rotation, orbital year, axial tilt, and moon counts.
          </p>
        </div>

        {/* Selector Pills */}
        <div className="flex flex-wrap gap-2">
          {worlds.map((planet) => {
            const isSelected = selectedIds.includes(planet.id);
            return (
              <button
                key={planet.id}
                type="button"
                onClick={() => togglePlanet(planet.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-all min-h-[34px] ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border border-cyan-500/50 shadow-sm font-bold'
                    : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-400 border border-slate-300 dark:border-white/10 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {isSelected ? <Check className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{planet.name}</span>
                {planet.type === 'Dwarf Planet' && (
                  <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300">
                    Dwarf
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Side-by-Side Parameter Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {selectedPlanets.map((planet) => (
            <div
              key={planet.id}
              className="glass-panel p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4 relative"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-black border border-white/15 shrink-0">
                    <SafeImage
                      src={planet.image}
                      fallbackSrc={DEFAULT_COSMIC_FALLBACK}
                      alt={planet.name}
                      className="w-full h-full object-contain p-0.5"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white truncate">{planet.name}</h3>
                    <span className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400 font-bold">{planet.type}</span>
                  </div>
                </div>
                {selectedIds.length > 2 && (
                  <button
                    type="button"
                    onClick={() => togglePlanet(planet.id)}
                    aria-label={`Remove ${planet.name} from comparison`}
                    className="p-1.5 rounded bg-slate-200 dark:bg-white/5 hover:bg-slate-300 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="space-y-2.5 divide-y divide-slate-200 dark:divide-white/5 text-xs font-mono">
                <div className="pt-2">
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-bold">Diameter</span>
                  <span className="text-slate-900 dark:text-white font-bold break-words">{planet.physical.diameter}</span>
                </div>
                <div className="pt-2">
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-bold">Mass</span>
                  <span className="text-cyan-700 dark:text-cyan-300 font-bold break-words">{planet.physical.mass}</span>
                </div>
                <div className="pt-2">
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-bold">Surface Gravity</span>
                  <span className="text-emerald-700 dark:text-emerald-300 font-bold">{planet.physical.gravity}</span>
                </div>
                <div className="pt-2">
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-bold">Avg Solar Distance</span>
                  <span className="text-purple-700 dark:text-purple-300 font-bold break-words">{planet.orbit.distanceFromSun}</span>
                </div>
                <div className="pt-2">
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-bold">Orbital Period</span>
                  <span className="text-slate-900 dark:text-white font-semibold">{planet.orbit.orbitalPeriod}</span>
                </div>
                <div className="pt-2">
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-bold">Rotation Period</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold break-words">{planet.orbit.dayLength}</span>
                  {planet.orbit.solarDayLength && (
                    <span className="block text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Solar day: {planet.orbit.solarDayLength}
                    </span>
                  )}
                </div>
                <div className="pt-2">
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-bold">Mean Temperature</span>
                  <span className="text-amber-700 dark:text-amber-300 font-bold break-words">{planet.physical.averageTemp}</span>
                </div>
                <div className="pt-2">
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-bold">Axial Tilt</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold">{planet.orbit.axialTilt || 'Unknown'}</span>
                </div>
                <div className="pt-2">
                  <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-bold">Known Moons</span>
                  <span className="text-slate-900 dark:text-white font-bold">
                    {planet.moonCount} {planet.moonsUpdatedAt ? `(${planet.moonsUpdatedAt})` : ''}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Visual Size & Quantitative Comparison Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Visual Relative Scale */}
        <section className="rounded-2xl glass-panel border border-slate-200 dark:border-white/10 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2">
            <h3 className="text-base font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Ruler className="w-4 h-4 text-cyan-500" />
              <span>Visual Relative Diameter Scale</span>
            </h3>
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">Proportional to largest selected</span>
          </div>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 flex flex-wrap items-end justify-around gap-4 min-h-[190px]">
            {selectedPlanets.map((p) => {
              const km = parseNumericKm(p.physical.diameter);
              const pxSize = Math.max(14, Math.round((km / maxDiameter) * 112));
              return (
                <div key={p.id} className="flex flex-col items-center gap-2 text-center">
                  <div className="h-[116px] flex items-end justify-center">
                    <div
                      className="rounded-full overflow-hidden border border-cyan-400/40 bg-black flex items-center justify-center shadow-lg"
                      style={{
                        width: p.id === 'haumea' ? `${Math.round(pxSize * 1.25)}px` : `${pxSize}px`,
                        height: `${pxSize}px`,
                      }}
                      title={`${p.name}: ${p.physical.diameter}`}
                    >
                      <img src={p.image} alt={p.name} className="w-full h-full object-contain" />
                    </div>
                  </div>
                  <div className="font-mono text-[11px]">
                    <span className="font-bold text-white block">{p.name}</span>
                    <span className="text-slate-400 text-[10px]">{km.toLocaleString()} km</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Surface Gravity & Solar Distance Bar Charts */}
        <section className="rounded-2xl glass-panel border border-slate-200 dark:border-white/10 p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2">
            <h3 className="text-base font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-500" />
              <span>Gravity &amp; Solar Distance Bars</span>
            </h3>
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">m/s² &amp; Astronomical Units</span>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-300 uppercase block">
                Surface / 1-Bar Gravity (m/s²)
              </span>
              {selectedPlanets.map((p) => {
                const g = parseGravity(p.physical.gravity);
                const pct = Math.max(4, Math.round((g / maxGravity) * 100));
                return (
                  <div key={p.id} className="space-y-1 text-xs font-mono">
                    <div className="flex justify-between text-slate-700 dark:text-slate-300">
                      <span>{p.name}</span>
                      <span className="font-bold">{g} m/s²</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full bg-emerald-500 transition-all duration-300" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-white/10">
              <span className="text-[11px] font-mono font-bold text-purple-700 dark:text-purple-300 uppercase block">
                Mean Distance from Sun (AU)
              </span>
              {selectedPlanets.map((p) => {
                const au = parseDistanceAu(p.orbit.distanceFromSun);
                const pct = Math.max(4, Math.round((au / maxAu) * 100));
                return (
                  <div key={p.id} className="space-y-1 text-xs font-mono">
                    <div className="flex justify-between text-slate-700 dark:text-slate-300">
                      <span>{p.name}</span>
                      <span className="font-bold">{au} AU</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full bg-purple-500 transition-all duration-300" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
