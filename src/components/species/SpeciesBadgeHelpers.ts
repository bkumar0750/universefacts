import type { LucideIcon } from 'lucide-react';
import {
  Bird,
  Bug,
  Fish,
  Footprints,
  Leaf,
  Microscope,
  PawPrint,
  ShieldAlert,
  Trees,
  Turtle,
  Waves,
} from 'lucide-react';
import type { ConservationCode, DataConfidence, SpeciesCategory } from '../../types/species';

export const CATEGORY_ICONS: Record<SpeciesCategory, LucideIcon> = {
  Mammals: PawPrint,
  Birds: Bird,
  Reptiles: Turtle,
  Amphibians: Footprints,
  Fish: Fish,
  Insects: Bug,
  Arachnids: ShieldAlert,
  'Marine Animals': Waves,
  Plants: Trees,
  Fungi: Leaf,
  Microorganisms: Microscope,
};

export function getConservationBadgeStyle(code: ConservationCode): string {
  switch (code) {
    case 'CR':
      return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35';
    case 'EN':
      return 'bg-orange-500/15 text-orange-800 dark:text-orange-300 border-orange-500/35';
    case 'VU':
      return 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/35';
    case 'NT':
      return 'bg-yellow-500/15 text-yellow-800 dark:text-yellow-300 border-yellow-500/35';
    case 'LC':
      return 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/35';
    default:
      return 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-400/30';
  }
}

export function getConfidenceBadgeStyle(status: DataConfidence): string {
  switch (status) {
    case 'Measured':
      return 'bg-emerald-500/12 text-emerald-800 dark:text-emerald-300 border-emerald-500/30';
    case 'Observed':
      return 'bg-sky-500/12 text-sky-800 dark:text-sky-300 border-sky-500/30';
    case 'Estimated':
      return 'bg-amber-500/12 text-amber-800 dark:text-amber-300 border-amber-500/30';
    case 'Not well studied':
    case 'Unknown':
    default:
      return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-400/25';
  }
}
