import type {
  ChapterContentBlock,
  ChapterDiscoveryItem,
  ChapterReferenceItem,
  ChapterTimelineEvent,
  EvolutionChapter,
  EvolutionMediaType,
} from '../types/evolution';
import { EVOLUTION_CHAPTER_MEDIA_BY_NUM } from './evolutionChapterMediaMap';

export interface MediaAssetPreset {
  url: string;
  alt: string;
  credit: string;
  sourceUrl: string;
  license: string;
  mediaType: EvolutionMediaType;
}

export const EVOLUTION_MEDIA_PRESETS = {
  carina: {
    url: '/images/evolution/era02-carina-cliffs.jpg',
    alt: 'JWST Cosmic Cliffs star-forming nebula sculpted by intense ultraviolet winds',
    credit: 'NASA, ESA, CSA, STScI — JWST Carina Nebula',
    sourceUrl: 'https://webbtelescope.org/',
    license: 'Public Domain (NASA/ESA/CSA)',
    mediaType: 'scientific-photo',
  },
  hubbleDeep: {
    url: '/images/evolution/ch10-hubble-deep-field.jpg',
    alt: 'Hubble Ultra Deep Field capturing galaxies across billions of light-years',
    credit: 'NASA / ESA / S. Beckwith (STScI) / HUDF Team',
    sourceUrl: 'https://hubblesite.org/',
    license: 'Public Domain (NASA/ESA)',
    mediaType: 'scientific-photo',
  },
  pop3Dawn: {
    url: '/images/evolution/ch11-pop3-cosmic-dawn.jpg',
    alt: 'Educational illustration of early massive stars ionizing surrounding primordial hydrogen gas',
    credit: 'UniverseFacts Scientific Illustration',
    sourceUrl: 'https://webbtelescope.org/contents/articles/cosmic-dawn',
    license: 'UniverseFacts Educational Plate',
    mediaType: 'educational-illustration',
  },
  crab: {
    url: '/images/evolution/ch14-crab-nebula.jpg',
    alt: 'Hubble image of the Crab Nebula supernova remnant expanding into interstellar space',
    credit: 'NASA / ESA / J. Hester & A. Loll (ASU)',
    sourceUrl: 'https://hubblesite.org/',
    license: 'Public Domain (NASA/ESA)',
    mediaType: 'scientific-photo',
  },
  milkyWay: {
    url: '/images/evolution/ch18-milky-way-spitzer.jpg',
    alt: 'Infrared Spitzer panorama along the dusty plane and central bulge of the Milky Way',
    credit: 'NASA / JPL-Caltech (Spitzer GLIMPSE)',
    sourceUrl: 'https://science.nasa.gov/mission/spitzer/',
    license: 'Public Domain (NASA)',
    mediaType: 'scientific-photo',
  },
  bulletCluster: {
    url: '/images/evolution/ch08-bullet-cluster.jpg',
    alt: 'Chandra and Hubble composite mapping unseen dark matter gravity wells in colliding galaxy clusters',
    credit: 'NASA/CXC/STScI (Chandra & Hubble Survey)',
    sourceUrl: 'https://chandra.harvard.edu/photo/2006/1e0657/',
    license: 'Public Domain (NASA)',
    mediaType: 'scientific-photo',
  },
  disk: {
    url: '/images/evolution/ch21-protoplanetary-disk.jpg',
    alt: 'Educational illustration of a rotating gas and dust protoplanetary disk carving planetary orbits',
    credit: 'UniverseFacts Scientific Illustration',
    sourceUrl: 'https://science.nasa.gov/solar-system/',
    license: 'UniverseFacts Educational Plate',
    mediaType: 'educational-illustration',
  },
  sun: {
    url: '/images/evolution/era03-sun-sdo.jpg',
    alt: 'NASA Solar Dynamics Observatory extreme-ultraviolet portrait of the Sun',
    credit: 'NASA / SDO AIA',
    sourceUrl: 'https://sdo.gsfc.nasa.gov/',
    license: 'Public Domain (NASA)',
    mediaType: 'scientific-photo',
  },
  moon: {
    url: '/images/evolution/ch24-moon-giant-impact.jpg',
    alt: 'High-resolution view of heavily cratered ancient lunar highlands',
    credit: 'NASA / GSFC / Arizona State University (LRO)',
    sourceUrl: 'https://moon.nasa.gov/',
    license: 'Public Domain (NASA)',
    mediaType: 'scientific-photo',
  },
  oceans: {
    url: '/images/evolution/ch28-hadean-oceans.jpg',
    alt: 'Educational reconstruction of cooling Hadean basaltic continents and steam-condensed oceans',
    credit: 'UniverseFacts Scientific Illustration',
    sourceUrl: 'https://www.usgs.gov/',
    license: 'UniverseFacts Educational Plate',
    mediaType: 'educational-illustration',
  },
  vents: {
    url: '/images/evolution/ch31-hydrothermal-origin.jpg',
    alt: 'Educational reconstruction of deep-sea mineral hydrothermal chimneys hosting prebiotic chemistry',
    credit: 'UniverseFacts Scientific Illustration',
    sourceUrl: 'https://oceanexplorer.noaa.gov/',
    license: 'UniverseFacts Educational Plate',
    mediaType: 'educational-illustration',
  },
  stromatolites: {
    url: '/images/evolution/ch35-stromatolites.jpg',
    alt: 'Living layered microbial stromatolite structures resembling ancient Archean ecosystems',
    credit: 'Paul Harrison / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Stromatolites_in_Sharkbay.jpg',
    license: 'CC BY-SA 3.0',
    mediaType: 'scientific-photo',
  },
  iron: {
    url: '/images/evolution/ch38-banded-iron.jpg',
    alt: 'Precambrian banded iron formation preserving Earth’s oxygenation shift',
    credit: 'André Karwath / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/',
    license: 'CC BY-SA 2.5',
    mediaType: 'scientific-photo',
  },
  burgess: {
    url: '/images/evolution/ch42-burgess-shale.jpg',
    alt: 'Cambrian marine fossil preservation illustrating early animal body plans',
    credit: 'Smithsonian / Wikimedia Commons (Marrella splendens)',
    sourceUrl: 'https://naturalhistory.si.edu/',
    license: 'Public Domain / CC BY-SA',
    mediaType: 'scientific-photo',
  },
  tetrapods: {
    url: '/images/evolution/ch47-devonian-tetrapods.jpg',
    alt: 'Educational reconstruction of Devonian wetland forests and amphibious lobe-finned vertebrates',
    credit: 'UniverseFacts Scientific Illustration',
    sourceUrl: 'https://ucmp.berkeley.edu/',
    license: 'UniverseFacts Educational Plate',
    mediaType: 'educational-illustration',
  },
  diversity: {
    url: '/images/diversity-of-life-evolution.jpg',
    alt: 'Scientific scale illustration spanning microscopic cells to multicellular organisms and ecosystems',
    credit: 'UniverseFacts Educational Scale Archive',
    sourceUrl: 'https://www.universefacts.space/evolution',
    license: 'UniverseFacts Educational Plate',
    mediaType: 'educational-illustration',
  },
  trex: {
    url: '/images/evolution/ch51-trex-holotype.jpg',
    alt: 'Mounted fossil skeleton showcasing Mesozoic archosaur anatomy',
    credit: 'Scott Robert Anselmo / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tyrannosaurus_Rex_Holotype.jpg',
    license: 'CC BY-SA 3.0',
    mediaType: 'scientific-photo',
  },
  chicxulub: {
    url: '/images/evolution/ch58-chicxulub-crater.jpg',
    alt: 'Orbital radar and gravity visualization of the buried Chicxulub impact basin',
    credit: 'NASA / JPL-Caltech (SRTM)',
    sourceUrl: 'https://www.jpl.nasa.gov/',
    license: 'Public Domain (NASA)',
    mediaType: 'scientific-photo',
  },
  lucy: {
    url: '/images/evolution/ch62-australopithecus-lucy.jpg',
    alt: 'Australopithecus afarensis skeletal fossil cast showing bipedal hip and limb structure',
    credit: 'Museum Naturalis / Wikimedia Commons',
    sourceUrl: 'https://humanorigins.si.edu/',
    license: 'CC BY-SA 3.0',
    mediaType: 'scientific-photo',
  },
  sapiens: {
    url: '/images/evolution/ch67-homo-sapiens-emergence.jpg',
    alt: 'Educational reconstruction of early Homo sapiens stone craft and symbolic expression',
    credit: 'UniverseFacts Scientific Illustration',
    sourceUrl: 'https://humanorigins.si.edu/',
    license: 'UniverseFacts Educational Plate',
    mediaType: 'educational-illustration',
  },
  agriculture: {
    url: '/images/evolution/ch71-neolithic-agriculture.jpg',
    alt: 'Educational reconstruction of early Holocene domesticated grain terraces and permanent villages',
    credit: 'UniverseFacts Scientific Illustration',
    sourceUrl: 'https://www.fao.org/',
    license: 'UniverseFacts Educational Plate',
    mediaType: 'educational-illustration',
  },
  cuneiform: {
    url: '/images/evolution/ch75-cuneiform-tablet.jpg',
    alt: 'Ancient clay cuneiform record documenting early urban administration and astronomy',
    credit: 'British Museum / Wikimedia Commons',
    sourceUrl: 'https://www.britishmuseum.org/',
    license: 'CC BY-SA 4.0',
    mediaType: 'scientific-photo',
  },
  giza: {
    url: '/images/evolution/era08-giza-pyramids.jpg',
    alt: 'ISS orbital photograph of monumental Nile Valley engineering along the Giza plateau',
    credit: 'NASA Expedition 7 (ISS)',
    sourceUrl: 'https://earthobservatory.nasa.gov/',
    license: 'Public Domain (NASA)',
    mediaType: 'scientific-photo',
  },
  steam: {
    url: '/images/evolution/ch81-watt-steam-engine.jpg',
    alt: 'Historic Boulton and Watt beam steam engine driving industrial mechanical power',
    credit: 'Science Museum London / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Old_bess_steam_engine_1777.jpg',
    license: 'CC BY-SA 4.0',
    mediaType: 'scientific-photo',
  },
  transistor: {
    url: '/images/evolution/ch88-first-transistor.jpg',
    alt: 'Historic Bell Labs point-contact semiconductor transistor initiating microelectronics',
    credit: 'Bell Labs / Wikimedia Commons',
    sourceUrl: 'https://www.nobelprize.org/',
    license: 'Public Domain',
    mediaType: 'scientific-photo',
  },
  apollo: {
    url: '/images/evolution/ch91-apollo-earthrise.jpg',
    alt: 'Apollo 8 Earthrise photograph showing Earth suspended above the lunar horizon',
    credit: 'NASA (Apollo 8 AS08-14-2383)',
    sourceUrl: 'https://science.nasa.gov/',
    license: 'Public Domain (NASA)',
    mediaType: 'scientific-photo',
  },
  horizon: {
    url: '/images/evolution/ch100-earth-horizon.jpg',
    alt: 'Earth’s delicate blue atmospheric limb photographed from the International Space Station',
    credit: 'NASA Expedition 26 (ISS)',
    sourceUrl: 'https://earthobservatory.nasa.gov/',
    license: 'Public Domain (NASA)',
    mediaType: 'scientific-photo',
  },
} satisfies Record<string, MediaAssetPreset>;

export type EvolutionMediaKey = keyof typeof EVOLUTION_MEDIA_PRESETS;

export interface CompactChapterSection {
  heading: string;
  body: string;
  factTitle: string;
  factDetail: string;
}

export interface CompactChapterSpec {
  chapterNumber: number;
  slug: string;
  eraId: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  timePeriod: string;
  mediaKey: EvolutionMediaKey;
  coreConclusion: string;
  sections: [CompactChapterSection, CompactChapterSection, CompactChapterSection?];
  scienceSummary: string;
  evidenceCategory: 'established' | 'mixed' | 'hypothesis';
  timeline: ChapterTimelineEvent[];
  discoveries: ChapterDiscoveryItem[];
  interestingFacts: string[];
  scientificEvidence: string;
  references: {
    title: string;
    source: string;
    url: string;
    year?: string;
    evidenceType?: ChapterReferenceItem['evidenceType'];
  }[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  relatedChapterSlugs?: string[];
  nextPreviewHook: string;
  visualTheme: string;
}

export function buildEvolutionChapter(spec: CompactChapterSpec): EvolutionChapter {
  const media = EVOLUTION_CHAPTER_MEDIA_BY_NUM[spec.chapterNumber] ?? EVOLUTION_MEDIA_PRESETS[spec.mediaKey];
  const padNum = String(spec.chapterNumber).padStart(2, '0');
  const chId = `ch-${padNum}-${spec.slug}`;
  const blocks: ChapterContentBlock[] = [];
  let sort = 1;

  spec.sections.forEach((sec, idx) => {
    if (!sec) return;
    blocks.push({
      id: `b-${padNum}-h${idx + 1}`,
      type: 'heading',
      sortOrder: sort++,
      heading: `${spec.chapterNumber}.${idx + 1} ${sec.heading}`,
      headingLevel: 2,
    });
    blocks.push({
      id: `b-${padNum}-p${idx + 1}`,
      type: 'paragraph',
      sortOrder: sort++,
      text: sec.body,
    });
    if (idx === 0) {
      blocks.push({
        id: `b-${padNum}-img`,
        type: 'image',
        sortOrder: sort++,
        imageUrl: media.url,
        imageAlt: media.alt,
        imageCaption: `${spec.title} — ${spec.subtitle}`,
        imageCredit: media.credit,
        imageSourceUrl: media.sourceUrl,
        imageLicense: media.license,
        mediaType: media.mediaType,
      });
    }
    blocks.push({
      id: `b-${padNum}-f${idx + 1}`,
      type: 'fact',
      sortOrder: sort++,
      factTitle: sec.factTitle,
      factDetail: sec.factDetail,
    });
  });

  blocks.push({
    id: `b-${padNum}-sci`,
    type: 'science',
    sortOrder: sort++,
    scienceTitle: 'Scientific Evidence & Open Uncertainty',
    evidenceLevel: spec.evidenceCategory,
    scienceBody: spec.scienceSummary,
  });

  blocks.push({
    id: `b-${padNum}-summary`,
    type: 'fact',
    sortOrder: sort++,
    factTitle: 'One-Sentence Summary',
    factDetail: spec.shortDescription,
  });

  return {
    id: chId,
    slug: spec.slug,
    eraId: spec.eraId,
    chapterNumber: spec.chapterNumber,
    sortOrder: spec.chapterNumber,
    title: spec.title,
    subtitle: spec.subtitle,
    shortDescription: spec.shortDescription,
    timePeriod: spec.timePeriod,
    heroImage: media.url,
    heroImageAlt: media.alt,
    heroImageCredit: media.credit,
    heroImageSourceUrl: media.sourceUrl,
    heroImageLicense: media.license,
    heroImageType: media.mediaType,
    introduction: spec.coreConclusion,
    estimatedReadMinutes: 5,
    blocks,
    timeline: spec.timeline,
    discoveries: spec.discoveries,
    interestingFacts: spec.interestingFacts,
    scientificEvidence: spec.scientificEvidence,
    evidenceCategory: spec.evidenceCategory,
    references: spec.references.map((r, ri) => ({
      id: `ref-${padNum}-${ri + 1}`,
      title: r.title,
      source: r.source,
      url: r.url,
      year: r.year,
      evidenceType: r.evidenceType || 'synthesis',
    })),
    quiz: spec.quiz.map((q, qi) => ({
      id: `q-${padNum}-${qi + 1}`,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    })),
    relatedChapterSlugs: spec.relatedChapterSlugs || [],
    nextPreviewHook: spec.nextPreviewHook,
    visualTheme: spec.visualTheme,
    seoTitle: `Chapter ${spec.chapterNumber}: ${spec.title} | Evolution of Everything`,
    seoDescription: spec.shortDescription.slice(0, 158),
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  };
}
