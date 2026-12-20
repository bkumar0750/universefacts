import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { EXTENDED_MISSIONS_DATA } from '../data/missionsData';
import { getPublicMission } from '../lib/api/publicApi';
import type { ExtendedMission } from '../types';
import { ArrowLeft, Rocket, ExternalLink, CheckCircle2 } from 'lucide-react';
import { SourceBadge } from '../components/SourceBadge';
import { RelatedContentSection } from '../components/RelatedContentSection';

export const MissionDetailPage: React.FC = () => {
  const { t } = useTranslation(['missions', 'common']);
  const { missionId } = useParams<{ missionId: string }>();
  const navigate = useNavigate();

  const id = missionId || '';
  const baseline = EXTENDED_MISSIONS_DATA.find((m) => m.id.toLowerCase() === id.toLowerCase()) || null;
  const [mission, setMission] = useState<ExtendedMission | null>(baseline);
  const [loading, setLoading] = useState(!baseline);

  useEffect(() => {
    let active = true;
    getPublicMission(id)
      .then((res) => {
        if (active && res) setMission(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading && !mission) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-xs font-mono text-slate-500">
        {t('missions:detail.loading')}
      </div>
    );
  }

  if (!mission) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
        <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white">{t('missions:detail.notFound')}</h1>
        <button
          onClick={() => navigate('/missions')}
          className="px-6 py-2.5 rounded-full bg-cyan-500 text-slate-950 font-bold text-xs shadow-lg hover:scale-105 transition-all"
        >
          {t('missions:detail.backToMissions')}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-12">

      <button
        onClick={() => navigate('/missions')}
        className="inline-flex items-center gap-2 text-xs font-mono font-bold text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
        <span>{t('missions:detail.backToMissions')}</span>
      </button>

      {/* Hero Banner */}
      <div className="glass-panel p-8 rounded-3xl border border-slate-200 dark:border-white/10 space-y-4 relative overflow-hidden shadow-xl animate-fade-in-up">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/20 border border-cyan-500/40 text-cyan-700 dark:text-cyan-300">
              {mission.agency}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300">
              {mission.status}
            </span>
          </div>

          <a
            href={mission.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-all shadow-md"
          >
            <span>{t('missions:detail.sources')}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
          {mission.name}
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono pt-2 border-t border-slate-200 dark:border-white/10">
          <div>{t('missions:card.launched')}: <strong className="text-slate-900 dark:text-white block font-bold">{mission.launchDate}</strong></div>
          <div>{t('missions:card.destination')}: <strong className="text-cyan-700 dark:text-cyan-300 block font-bold">{mission.destination}</strong></div>
          <div>{t('missions:card.agency')}: <strong className="text-amber-700 dark:text-amber-300 block font-bold">{mission.agency}</strong></div>
        </div>
      </div>

      {/* MISSION DESCRIPTION */}
      <section className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 space-y-3 animate-fade-in-up delay-100 shadow-md">
        <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Rocket className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
          <span>{t('missions:detail.objectives')}</span>
        </h2>
        <p className="text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
          {mission.description}
        </p>
      </section>

      {/* MAJOR DISCOVERIES */}
      <section className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 space-y-4 animate-fade-in-up delay-200 shadow-md">
        <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">{t('missions:detail.discoveries')}</h2>
        <div className="space-y-3">
          {mission.majorDiscoveries.map((disc, idx) => (
            <div key={idx} className="glass-panel p-4 rounded-2xl border border-slate-200 dark:border-white/10 flex items-start gap-3 bg-white/60 dark:bg-slate-900/60">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-sans">{disc}</p>
            </div>
          ))}
        </div>
      </section>

      <SourceBadge sources={[{ name: (['NASA', 'ISRO', 'ESA', 'JAXA'].includes(mission.agency) ? mission.agency : 'Scientific Institution') as any, url: mission.sourceUrl }]} />

      {(() => {
        const idx = EXTENDED_MISSIONS_DATA.findIndex((m) => m.id.toLowerCase() === id.toLowerCase());
        const prevItem = idx > 0 ? EXTENDED_MISSIONS_DATA[idx - 1] : null;
        const nextItem = idx >= 0 && idx < EXTENDED_MISSIONS_DATA.length - 1 ? EXTENDED_MISSIONS_DATA[idx + 1] : null;
        return (
          <RelatedContentSection
            prev={prevItem ? { label: prevItem.name, sub: `${prevItem.agency} · ${prevItem.destination}`, path: `/missions/${prevItem.id}` } : null}
            next={nextItem ? { label: nextItem.name, sub: `${nextItem.agency} · ${nextItem.destination}`, path: `/missions/${nextItem.id}` } : null}
            relatedPaths={['/solar-system', '/exoplanets', '/earth']}
            heading="Explore Connected Targets"
          />
        );
      })()}

    </div>
  );
};
