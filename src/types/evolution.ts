export type EvolutionMediaType = 'scientific-photo' | 'educational-illustration';
export type EvolutionStatus = 'draft' | 'published' | 'archived';
export type ScientificEvidenceCategory = 'established' | 'mixed' | 'hypothesis' | 'speculation';

export type ChapterContentBlockType =
  | 'paragraph'
  | 'heading'
  | 'image'
  | 'gallery'
  | 'video'
  | 'quote'
  | 'timeline'
  | 'fact'
  | 'science'
  | 'comparison'
  | 'diagram'
  | 'quiz'
  | 'reference';

export interface ChapterGalleryItem {
  url: string;
  alt: string;
  caption: string;
  credit: string;
  sourceUrl?: string;
  mediaType: EvolutionMediaType;
}

export interface ChapterTimelineEvent {
  timeLabel: string;
  title: string;
  detail: string;
  evidenceNote?: string;
}

export interface ChapterComparisonColumn {
  label: string;
  subtitle?: string;
  metrics: { key: string; value: string }[];
}

export interface ChapterDiagramSpec {
  diagramKind:
    | 'cosmic-expansion'
    | 'nucleosynthesis-chain'
    | 'solar-accretion'
    | 'hydrothermal-abiogenesis'
    | 'endosymbiosis'
    | 'branching-hominins'
    | 'carbon-energy-shift'
    | 'custom-nodes';
  title: string;
  caption: string;
  nodes: { label: string; metric: string; note: string }[];
}

export interface ChapterQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChapterReferenceItem {
  id: string;
  title: string;
  source: string;
  url: string;
  year?: string;
  evidenceType?: 'observation' | 'fossil-record' | 'peer-reviewed' | 'synthesis';
}

export interface ChapterDiscoveryItem {
  title: string;
  dateOrYear: string;
  detail: string;
  locationOrMission?: string;
}

export interface ChapterContentBlock {
  id: string;
  type: ChapterContentBlockType;
  sortOrder: number;
  heading?: string;
  headingLevel?: 2 | 3;
  text?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageCredit?: string;
  imageSourceUrl?: string;
  imageLicense?: string;
  mediaType?: EvolutionMediaType;
  galleryItems?: ChapterGalleryItem[];
  videoUrl?: string;
  videoTitle?: string;
  quoteText?: string;
  quoteAttribution?: string;
  timelineEvents?: ChapterTimelineEvent[];
  factTitle?: string;
  factDetail?: string;
  scienceTitle?: string;
  scienceBody?: string;
  evidenceLevel?: ScientificEvidenceCategory;
  comparisonTitle?: string;
  comparisonLeft?: ChapterComparisonColumn;
  comparisonRight?: ChapterComparisonColumn;
  diagram?: ChapterDiagramSpec;
  quizQuestions?: ChapterQuizQuestion[];
  references?: ChapterReferenceItem[];
}

export interface EvolutionEra {
  id: string;
  slug: string;
  eraNumber: number;
  sortOrder: number;
  title: string;
  subtitle: string;
  timeSpan: string;
  chapterRange: string;
  summary: string;
  heroImage: string;
  heroImageCredit: string;
  heroImageType: EvolutionMediaType;
  heroImageLicense: string;
  heroImageSourceUrl: string;
  accentColor: string;
  status: EvolutionStatus;
  publishedChapters?: number;
  totalChapters?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface EvolutionChapter {
  id: string;
  slug: string;
  eraId: string;
  eraTitle?: string;
  eraNumber?: number;
  chapterNumber: number;
  sortOrder: number;
  title: string;
  subtitle: string;
  shortDescription: string;
  timePeriod: string;
  heroImage: string;
  heroImageAlt: string;
  heroImageCredit: string;
  heroImageSourceUrl: string;
  heroImageLicense: string;
  heroImageType: EvolutionMediaType;
  introduction: string;
  estimatedReadMinutes: number;
  blocks: ChapterContentBlock[];
  timeline: ChapterTimelineEvent[];
  discoveries: ChapterDiscoveryItem[];
  interestingFacts: string[];
  scientificEvidence: string;
  evidenceCategory: 'established' | 'mixed' | 'hypothesis';
  references: ChapterReferenceItem[];
  quiz: ChapterQuizQuestion[];
  relatedChapterSlugs: string[];
  nextPreviewHook: string;
  visualTheme: string;
  seoTitle: string;
  seoDescription: string;
  viewCount: number;
  completionCount: number;
  status: EvolutionStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface LocalEvolutionProgress {
  lastChapterSlug: string | null;
  bookmarks: string[];
  completedChapters: string[];
  recentlyViewed: string[];
  scrollProgressBySlug: Record<string, number>;
  quizScoresBySlug: Record<string, { score: number; total: number }>;
}
