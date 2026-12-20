import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { EXTENDED_MISSIONS_DATA } from '../data/missionsData';
import { getPublicMission } from '../lib/api/publicApi';
import type { ExtendedMission } from '../types';
import { ArrowLeft, Rocket, ExternalLink, CheckCircle2, Camera, Activity } from 'lucide-react';
import { SourceBadge } from '../components/SourceBadge';
import { RelatedContentSection } from '../components/RelatedContentSection';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../components/SafeImage';
import { JWSTFrontiersStudio } from '../components/missions/JWSTFrontiersStudio';
import { Chandrayaan3FrontiersStudio } from '../components/missions/Chandrayaan3FrontiersStudio';
import { PerseveranceFrontiersStudio } from '../components/missions/PerseveranceFrontiersStudio';
import { AdityaL1FrontiersStudio } from '../components/missions/AdityaL1FrontiersStudio';
import { Voyager1FrontiersStudio } from '../components/missions/Voyager1FrontiersStudio';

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
    <div className="space-y-6 pb-10">

      <button
        onClick={() => navigate('/missions')}
        className="inline-flex items-center gap-2 text-xs font-mono font-bold text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
        <span>{t('missions:detail.backToMissions')}</span>
      </button>

      {/* Hero Dossier Banner with Verified Image & Telemetry */}
      <div className="glass-panel p-4 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 space-y-5 relative overflow-hidden shadow-xl animate-fade-in-up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-center">
          {/* Mission Photo Frame */}
          <div className="lg:col-span-5 relative h-52 sm:h-64 rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-lg">
            <SafeImage
              src={
                mission.id === 'james-webb'
                  ? '/images/evolution/ch94-hubble-james-webb-deepest-views-universe.jpg'
                  : mission.image
              }
              fallbackSrc={DEFAULT_COSMIC_FALLBACK}
              alt={mission.name}
              loading="eager"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
            <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-slate-950/90 border border-white/15 text-[10px] font-mono font-bold text-cyan-300 inline-flex items-center gap-1">
              <Camera className="w-3 h-3 text-cyan-400" />
              <span>{mission.imageType}</span>
            </span>
            <span className="absolute bottom-2.5 left-2.5 right-2.5 text-[10px] font-mono text-slate-200 bg-slate-950/80 px-2.5 py-1 rounded-lg truncate">
              Credit: {mission.imageCredit}
            </span>
          </div>

          {/* Core Identification & Metadata */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/15 border border-cyan-500/40 text-cyan-800 dark:text-cyan-300">
                  {mission.agency}
                  {mission.partnerAgencies?.length ? ` + ${mission.partnerAgencies.join('/')}` : ''}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/15 border border-emerald-500/40 text-emerald-800 dark:text-emerald-300">
                  {mission.status}
                </span>
              </div>

              <a
                href={mission.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-sky-600 text-white hover:bg-sky-500 transition-all shadow-sm"
              >
                <span>{t('missions:detail.sources')}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
              {mission.name}
            </h1>

            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
              {mission.description}
            </p>

            {/* 4-cell compact telemetry grid (2x2 mobile, 4x1 desktop -> 0 orphans) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono pt-2 border-t border-slate-200 dark:border-white/10">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 text-[10px] block uppercase">{t('missions:card.launched')}</span>
                <strong className="text-slate-900 dark:text-white font-bold block truncate">{mission.launchDate}</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 text-[10px] block uppercase">{t('missions:card.destination')}</span>
                <strong className="text-cyan-700 dark:text-cyan-300 font-bold block truncate">{mission.destination}</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 text-[10px] block uppercase">Distance</span>
                <strong className="text-amber-700 dark:text-amber-300 font-bold block truncate">{mission.distance}</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 text-[10px] block uppercase">Launch Vehicle</span>
                <strong className="text-emerald-700 dark:text-emerald-300 font-bold block truncate">{mission.rocket}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SPECIALIZED MISSION 5-FRONTIER DOSSIER STUDIOS */}
      {mission.id.toLowerCase() === 'james-webb' && <JWSTFrontiersStudio />}
      {mission.id.toLowerCase() === 'chandrayaan-3' && <Chandrayaan3FrontiersStudio />}
      {mission.id.toLowerCase() === 'perseverance-rover' && <PerseveranceFrontiersStudio />}
      {mission.id.toLowerCase() === 'aditya-l1' && <AdityaL1FrontiersStudio />}
      {mission.id.toLowerCase() === 'voyager-1' && <Voyager1FrontiersStudio />}

      {/* OBJECTIVES & DNA PROFILE */}
      <section className="glass-panel p-4 sm:p-6 rounded-3xl border border-slate-200 dark:border-white/10 space-y-4 animate-fade-in-up delay-100 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Rocket className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            <span>{t('missions:detail.objectives')}</span>
          </h2>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-700 dark:text-amber-300">
            <Activity className="w-3.5 h-3.5" />
            <span>{mission.missionType} · {mission.duration}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {mission.majorDiscoveries.map((disc, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl border border-slate-200 dark:border-white/10 flex items-start gap-3 bg-slate-50 dark:bg-slate-900/70">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-sans leading-relaxed">{disc}</p>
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
            relatedPaths={['/galaxies', '/exoplanets', '/solar-system']}
            heading="Explore Connected Targets"
          />
        );
      })()}

    </div>
  );
};
