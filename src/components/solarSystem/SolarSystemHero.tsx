import React, { useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Compass, Info, Shuffle, Sun } from 'lucide-react';
import { RingedPlanetIcon } from '../AstronomyIcons';

interface SolarSystemHeroProps {
  onExploreClick: () => void;
  onSunClick: () => void;
  onRandomWorldClick: () => void;
  onJumpClick?: (id: string) => void;
}

const QUICK_JUMP_ITEMS = [
  { id: 'solar-origins-studio', label: 'Origins & Frost Line' },
  { id: 'architecture-map', label: 'Architecture' },
  { id: 'sun-section', label: 'The Sun' },
  { id: 'planetary-journey', label: '8 Planets' },
  { id: 'compare-worlds', label: 'Compare Worlds' },
  { id: 'dwarf-planets', label: 'Dwarf Planets' },
  { id: 'ocean-worlds-and-life', label: 'Ocean Worlds' },
  { id: 'discovery-map-and-library', label: 'NASA Archive' },
];

export const SolarSystemHero: React.FC<SolarSystemHeroProps> = ({
  onExploreClick,
  onSunClick,
  onRandomWorldClick,
  onJumpClick,
}) => {
  const { t } = useTranslation(['solar-system']);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animated Logarithmic Orbit Background Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 1000);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || 1000;
      height = canvas.height = canvas.parentElement?.clientHeight || 600;
    };
    window.addEventListener('resize', handleResize);

    const planets = [
      { name: 'Mercury', color: '#a1a1aa', radius: 4, distanceRatio: 0.12, speed: 0.04, angle: 0 },
      { name: 'Venus', color: '#fef08a', radius: 7, distanceRatio: 0.18, speed: 0.025, angle: 1.2 },
      { name: 'Earth', color: '#38bdf8', radius: 8, distanceRatio: 0.25, speed: 0.018, angle: 2.5 },
      { name: 'Mars', color: '#f87171', radius: 6, distanceRatio: 0.33, speed: 0.012, angle: 4.1 },
      { name: 'Jupiter', color: '#fb923c', radius: 18, distanceRatio: 0.46, speed: 0.007, angle: 0.8 },
      { name: 'Saturn', color: '#fde047', radius: 15, distanceRatio: 0.60, speed: 0.004, angle: 3.0, hasRings: true },
      { name: 'Uranus', color: '#22d3ee', radius: 11, distanceRatio: 0.74, speed: 0.0025, angle: 1.9 },
      { name: 'Neptune', color: '#60a5fa', radius: 10, distanceRatio: 0.88, speed: 0.0018, angle: 5.2 },
    ];

    let time = 0;

    const render = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const maxRadius = Math.min(width, height) * 0.44;

      // Draw Sun Glow
      const sunGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 45);
      sunGradient.addColorStop(0, '#ffffff');
      sunGradient.addColorStop(0.2, '#fef08a');
      sunGradient.addColorStop(0.6, '#f97316');
      sunGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = sunGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 45, 0, Math.PI * 2);
      ctx.fill();

      // Draw Orbit Lines & Animated Planets
      planets.forEach((p) => {
        const r = p.distanceRatio * maxRadius;

        // Orbit ring
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Planet position
        const currentAngle = p.angle + time * p.speed * 5;
        const px = centerX + Math.cos(currentAngle) * r;
        const py = centerY + Math.sin(currentAngle) * r;

        // Saturn Rings visualization
        if (p.hasRings) {
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.4)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(px, py, p.radius * 1.8, p.radius * 0.6, Math.PI / 4, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Planet sphere
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Planet glow
        const planetGlow = ctx.createRadialGradient(px, py, 0, px, py, p.radius * 2);
        planetGlow.addColorStop(0, p.color);
        planetGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = planetGlow;
        ctx.beginPath();
        ctx.arc(px, py, p.radius * 2, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="p-5 sm:p-10 rounded-3xl border border-slate-200 dark:border-cyan-500/20 bg-white dark:bg-slate-950 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-cyan-950/60 text-slate-900 dark:text-white relative overflow-hidden shadow-xl space-y-5 sm:space-y-6 animate-fade-in-up">

      {/* Background Canvas */}
      <div className="absolute inset-0 opacity-25 dark:opacity-55 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Notice Banner */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-200 dark:border-slate-800 pb-3.5">
        <div className="eyebrow">
          <RingedPlanetIcon className="w-3.5 h-3.5" />
          <span>{t('solar-system:eyebrow')}</span>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
          <Info className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
          <span>{t('solar-system:sections.zoomOut')}</span>
        </div>
      </div>

      {/* Main Title & Hero Copy */}
      <div className="relative z-10 space-y-3 max-w-3xl">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.06]">
          {t('solar-system:title')}
        </h1>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          {t('solar-system:subtitle')}
        </p>
      </div>

      {/* Action CTA Buttons */}
      <div className="relative z-10 flex flex-wrap gap-2.5 pt-0.5">
        <button
          type="button"
          onClick={onExploreClick}
          className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-sky-600 hover:bg-sky-500 text-white transition-colors inline-flex items-center gap-2"
        >
          <Compass className="w-4 h-4" strokeWidth={1.75} />
          <span>{t('solar-system:ctaExploreOrbits')}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={onSunClick}
          className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/35 hover:bg-amber-500/15 transition-colors inline-flex items-center gap-2"
        >
          <Sun className="w-4 h-4" strokeWidth={1.75} />
          <span>{t('solar-system:ctaInspectSun')}</span>
        </button>

        <button
          type="button"
          onClick={onRandomWorldClick}
          className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold glass-button text-slate-800 dark:text-slate-200 inline-flex items-center gap-2"
        >
          <Shuffle className="w-4 h-4 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
          <span>{t('solar-system:ctaRandomWorld')}</span>
        </button>
      </div>

      {/* Compact Section Jump Strip */}
      {onJumpClick && (
        <div className="relative z-10 pt-2 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0 font-bold">
            Jump to:
          </span>
          {QUICK_JUMP_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onJumpClick(item.id)}
              className="shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-cyan-300 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

    </section>
  );
};
