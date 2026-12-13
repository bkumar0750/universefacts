import React from 'react';

interface IconProps {
  className?: string;
}

/** Custom UniverseFacts orbital brand mark */
export const UniverseBrandMark: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3.2" />
    <ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(-28 12 12)" />
    <circle cx="18.6" cy="8.2" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

/** Custom spiral galaxy symbol */
export const GalaxySpiralIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
    <path d="M12 10.2c2.8-3.8 7.5-2.8 8.5.8.9 3.2-1.8 6.8-5.5 7.4" />
    <path d="M12 13.8c-2.8 3.8-7.5 2.8-8.5-.8-.9-3.2 1.8-6.8 5.5-7.4" />
    <circle cx="18.5" cy="6" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="5.5" cy="18" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

/** Custom ringed planet / solar system symbol */
export const RingedPlanetIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="5.2" />
    <path d="M4.2 14.8c-1.8-.6-2.5-1.7-2-2.9.8-1.9 5.5-2.6 10.6-1.4 5.1 1.2 8.7 3.7 7.9 5.6-.5 1.1-2.1 1.6-4.5 1.5" />
  </svg>
);
