import React, { useRef, useEffect } from 'react';
import { ArrowRight, Compass, Info, Shuffle, Sun } from 'lucide-react';
import { RingedPlanetIcon } from '../AstronomyIcons';

interface SolarSystemHeroProps {
  onExploreClick: () => void;
  onSunClick: () => void;
  onRandomWorldClick: () => void;
}

export const SolarSystemHero: React.FC<SolarSystemHeroProps> = ({
  onExploreClick,
  onSunClick,
  onRandomWorldClick,
}) => {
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
    <section className="glass-panel p-6 sm:p-12 rounded-3xl border border-slate-200 dark:border-cyan-500/20 bg-white/90 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-cyan-950/60 text-slate-900 dark:text-white relative overflow-hidden shadow-2xl space-y-8 animate-fade-in-up">
      
      {/* Background Canvas */}
      <div className="absolute inset-0 opacity-40 dark:opacity-60 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Notice Banner */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="eyebrow">
          <RingedPlanetIcon className="w-3.5 h-3.5" />
          <span>Solar System Orbital Atlas</span>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
          <Info className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
          <span>Logarithmic orbital radii compressed for visual comparison</span>
        </div>
      </div>

      {/* Main Title & Hero Copy */}
      <div className="relative z-10 space-y-4 max-w-3xl">
        <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.06]">
          Our Solar System
        </h1>
        <p className="text-lg font-medium text-sky-700 dark:text-sky-300 leading-snug">
          Eight planets, over 290 confirmed moons, and millions of minor bodies bound to one G-type main-sequence star.
        </p>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          Examine physical metrics, orbital resonances, Lagrange points, and mission history from the solar corona out to the Kuiper Belt and heliopause.
        </p>
      </div>

      {/* Action CTA Buttons */}
      <div className="relative z-10 flex flex-wrap gap-3 pt-1">
        <button
          type="button"
          onClick={onExploreClick}
          className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-sky-600 hover:bg-sky-500 text-white transition-colors inline-flex items-center gap-2"
        >
          <Compass className="w-4 h-4" strokeWidth={1.75} />
          <span>Explore Planets</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={onSunClick}
          className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/35 hover:bg-amber-500/15 transition-colors inline-flex items-center gap-2"
        >
          <Sun className="w-4 h-4" strokeWidth={1.75} />
          <span>Inspect the Sun</span>
        </button>

        <button
          type="button"
          onClick={onRandomWorldClick}
          className="px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold glass-button text-slate-800 dark:text-slate-200 inline-flex items-center gap-2"
        >
          <Shuffle className="w-4 h-4 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
          <span>Jump to Random Section</span>
        </button>
      </div>

    </section>
  );
};
