import React, { Suspense, lazy } from 'react';

const Universal3DPlanetViewer = lazy(() =>
  import('./Universal3DPlanetViewer').then((m) => ({ default: m.Universal3DPlanetViewer })),
);

interface NASA3DViewerProps {
  planetId: string;
  title: string;
  className?: string;
}

export const NASA3DViewer: React.FC<NASA3DViewerProps> = ({
  planetId,
  title,
  className = '',
}) => {
  return (
    <Suspense
      fallback={
        <div className={`w-full aspect-video rounded-2xl bg-slate-900/60 border border-slate-700/60 flex items-center justify-center text-sm text-slate-400 animate-pulse ${className}`}>
          Loading interactive 3D planetary renderer...
        </div>
      }
    >
      <Universal3DPlanetViewer
        planetId={planetId}
        title={title}
        className={className}
      />
    </Suspense>
  );
};
