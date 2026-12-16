import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  FlaskConical,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Microscope,
  Quote,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type {
  ChapterContentBlock,
  ChapterDiagramSpec,
  ChapterQuizQuestion,
  EvolutionChapter,
  EvolutionEra,
  ScientificEvidenceCategory,
} from '../../types/evolution';

const FALLBACK_EVOLUTION_IMG = '/images/diversity-of-life-evolution.jpg';

function EvidenceLevelBadge({ level }: { level?: ScientificEvidenceCategory | 'mixed' }) {
  if (level === 'hypothesis') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
        <FlaskConical className="w-3 h-3" />
        Active Hypothesis
      </span>
    );
  }
  if (level === 'speculation') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-500/30">
        <Compass className="w-3 h-3" />
        Far-Future Speculation
      </span>
    );
  }
  if (level === 'mixed') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30">
        <Microscope className="w-3 h-3" />
        Evidence + Open Frontier
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
      <ShieldCheck className="w-3 h-3" />
      Established Science
    </span>
  );
}

function ImageTypeTag({ mediaType }: { mediaType?: string }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
      <ImageIcon className="w-3 h-3 text-sky-600 dark:text-sky-400 shrink-0" />
      <span>{mediaType === 'educational-illustration' ? 'Scientific Illustration' : 'Archive Photography'}</span>
    </span>
  );
}

const InteractiveDiagramBlock: React.FC<{ diagram: ChapterDiagramSpec }> = ({ diagram }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const nodes = diagram.nodes || [];
  if (nodes.length === 0) return null;
  const active = nodes[selectedIdx] || nodes[0];

  return (
    <div className="my-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 font-semibold">
            Interactive Scientific Diagram
          </span>
          <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">
            {diagram.title}
          </h3>
        </div>
        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
          Step {selectedIdx + 1} of {nodes.length}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {nodes.map((node, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={`${node.label}-${idx}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`text-left p-3.5 rounded-xl border transition-colors ${
                isSelected
                  ? 'bg-sky-600 text-white border-sky-500 shadow-sm'
                  : 'bg-white dark:bg-slate-950/80 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500/40'
              }`}
            >
              <span
                className={`text-[10px] font-mono font-bold block ${
                  isSelected ? 'text-sky-100' : 'text-sky-600 dark:text-sky-400'
                }`}
              >
                0{idx + 1} · {node.metric}
              </span>
              <span className="font-display font-bold text-xs sm:text-sm block mt-0.5">{node.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <span className="font-display font-bold text-sm text-slate-900 dark:text-white">{active.label}</span>
          <span className="text-xs font-mono text-sky-600 dark:text-sky-400">{active.metric}</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{active.note}</p>
      </div>

      {diagram.caption && (
        <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{diagram.caption}</p>
      )}
    </div>
  );
};

interface QuizPanelProps {
  questions: ChapterQuizQuestion[];
  onQuizComplete?: (score: number, total: number) => void;
}

const InteractiveQuizPanel: React.FC<QuizPanelProps> = ({ questions, onQuizComplete }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  if (!questions || questions.length === 0) return null;

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;

  const selectOption = (q: ChapterQuizQuestion, optIdx: number) => {
    if (answers[q.id] !== undefined) return;
    const next = { ...answers, [q.id]: optIdx };
    setAnswers(next);
    if (Object.keys(next).length === questions.length && onQuizComplete) {
      const nextScore = questions.filter((item) => next[item.id] === item.correctIndex).length;
      onQuizComplete(nextScore, questions.length);
    }
  };

  return (
    <section
      aria-labelledby="knowledge-check-heading"
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 sm:p-7 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-semibold text-sky-600 dark:text-sky-400">
            <HelpCircle className="w-4 h-4" />
            <span>Quick Knowledge Check</span>
          </div>
          <h2 id="knowledge-check-heading" className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Verify Key Concepts from This Chapter
          </h2>
        </div>
        {answeredCount > 0 && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300">
            <Award className="w-4 h-4" />
            <span>
              Score: {correctCount} / {questions.length}
            </span>
          </div>
        )}
      </div>

      <div className="space-y-5">
        {questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          return (
            <div
              key={q.id || qIdx}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-3"
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {qIdx + 1}. {q.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, optIdx) => {
                  const isCorrect = optIdx === q.correctIndex;
                  const isSelected = picked === optIdx;
                  let btnStyle =
                    'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500/50';
                  if (isAnswered) {
                    if (isCorrect) {
                      btnStyle =
                        'bg-emerald-500/15 border-emerald-500/50 text-emerald-800 dark:text-emerald-200 font-semibold';
                    } else if (isSelected) {
                      btnStyle = 'bg-rose-500/15 border-rose-500/50 text-rose-800 dark:text-rose-200';
                    } else {
                      btnStyle =
                        'bg-white/50 dark:bg-slate-900/40 border-slate-200/70 dark:border-slate-800/70 text-slate-400';
                    }
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => selectOption(q, optIdx)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
              {isAnswered && q.explanation && (
                <p className="text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800">
                  <strong className="text-slate-900 dark:text-white">Explanation:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

interface EvolutionChapterRendererProps {
  chapter: EvolutionChapter;
  era?: EvolutionEra | null;
  onQuizComplete?: (score: number, total: number) => void;
  isPreviewBanner?: boolean;
}

export const EvolutionChapterRenderer: React.FC<EvolutionChapterRendererProps> = ({
  chapter,
  era,
  onQuizComplete,
  isPreviewBanner = false,
}) => {
  const [heroSrc, setHeroSrc] = useState(chapter.heroImage || FALLBACK_EVOLUTION_IMG);

  React.useEffect(() => {
    setHeroSrc(chapter.heroImage || FALLBACK_EVOLUTION_IMG);
  }, [chapter.id, chapter.heroImage]);

  const renderBlock = (block: ChapterContentBlock) => {
    switch (block.type) {
      case 'heading':
        return block.headingLevel === 3 ? (
          <h3 key={block.id} className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white pt-3">
            {block.heading || block.text}
          </h3>
        ) : (
          <h2
            key={block.id}
            className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white pt-4 border-t border-slate-200/70 dark:border-slate-800/70"
          >
            {block.heading || block.text}
          </h2>
        );

      case 'paragraph':
        return (
          <p key={block.id} className="text-base sm:text-[17px] text-slate-700 dark:text-slate-200 leading-[1.8]">
            {block.text}
          </p>
        );

      case 'image':
        return (
          <figure
            key={block.id}
            className="my-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950"
          >
            <div className="relative">
              <img
                src={block.imageUrl || FALLBACK_EVOLUTION_IMG}
                alt={block.imageAlt || chapter.title}
                loading="lazy"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = FALLBACK_EVOLUTION_IMG;
                }}
                className="w-full max-h-[460px] object-cover"
              />
              <div className="absolute top-3 left-3">
                <ImageTypeTag mediaType={block.mediaType} />
              </div>
            </div>
            {(block.imageCaption || block.imageCredit) && (
              <figcaption className="px-4 py-3 bg-white dark:bg-slate-900 text-xs text-slate-600 dark:text-slate-300 flex flex-wrap items-center justify-between gap-2">
                <span>{block.imageCaption}</span>
                {block.imageCredit && (
                  <span className="font-mono text-[11px] text-slate-500">
                    Credit: {block.imageCredit}
                    {block.imageLicense ? ` (${block.imageLicense})` : ''}
                  </span>
                )}
              </figcaption>
            )}
          </figure>
        );

      case 'gallery':
        return (
          <div key={block.id} className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(block.galleryItems || []).map((item, idx) => (
              <figure
                key={idx}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
              >
                <div className="relative h-52 bg-slate-950">
                  <img
                    src={item.url || FALLBACK_EVOLUTION_IMG}
                    alt={item.alt || item.caption}
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = FALLBACK_EVOLUTION_IMG;
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <ImageTypeTag mediaType={item.mediaType} />
                  </div>
                </div>
                <figcaption className="p-3 text-xs text-slate-600 dark:text-slate-300 space-y-0.5">
                  <p>{item.caption}</p>
                  <p className="text-[10px] font-mono text-slate-500">Credit: {item.credit}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        );

      case 'video':
        return (
          <div
            key={block.id}
            className="my-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 space-y-2"
          >
            {block.videoTitle && (
              <p className="text-xs font-mono font-semibold text-sky-400">{block.videoTitle}</p>
            )}
            {block.videoUrl && (block.videoUrl.includes('youtube.com') || block.videoUrl.includes('vimeo.com')) ? (
              <div className="aspect-video w-full rounded-xl overflow-hidden">
                <iframe
                  src={block.videoUrl}
                  title={block.videoTitle || 'Evolution Documentary Clip'}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : block.videoUrl ? (
              <a
                href={block.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 hover:underline"
              >
                <span>Open Scientific Video Resource</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : null}
          </div>
        );

      case 'quote':
        return (
          <blockquote
            key={block.id}
            className="my-6 pl-5 border-l-4 border-sky-500 py-2 space-y-1.5 bg-slate-50/70 dark:bg-slate-900/50 pr-4 rounded-r-xl"
          >
            <Quote className="w-4 h-4 text-sky-500 opacity-80" />
            <p className="font-display text-lg sm:text-xl italic text-slate-900 dark:text-slate-100 leading-relaxed">
              “{block.quoteText || block.text}”
            </p>
            {block.quoteAttribution && (
              <footer className="text-xs font-mono text-slate-500 dark:text-slate-400">
                — {block.quoteAttribution}
              </footer>
            )}
          </blockquote>
        );

      case 'timeline':
        return (
          <div
            key={block.id}
            className="my-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 space-y-4"
          >
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Deep-Time Progression
            </span>
            <div className="space-y-3 border-l-2 border-sky-500/30 pl-4">
              {(block.timelineEvents || []).map((ev, i) => (
                <div key={i} className="relative">
                  <span className="text-[11px] font-mono font-bold text-sky-700 dark:text-sky-300 block">
                    {ev.timeLabel}
                  </span>
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{ev.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{ev.detail}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'fact':
        return (
          <aside
            key={block.id}
            className="my-6 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] dark:bg-amber-500/[0.08] p-5 space-y-1.5"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Did You Know? · {block.factTitle || 'Key Scientific Insight'}</span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {block.factDetail || block.text}
            </p>
          </aside>
        );

      case 'science':
        return (
          <div
            key={block.id}
            className="my-6 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.05] dark:bg-slate-900/80 p-5 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {block.scienceTitle || 'Scientific Consensus & Frontier'}
              </h3>
              <EvidenceLevelBadge level={block.evidenceLevel} />
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {block.scienceBody || block.text}
            </p>
          </div>
        );

      case 'comparison':
        if (!block.comparisonLeft || !block.comparisonRight) return null;
        return (
          <div
            key={block.id}
            className="my-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 space-y-4"
          >
            {block.comparisonTitle && (
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                {block.comparisonTitle}
              </h3>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[block.comparisonLeft, block.comparisonRight].map((col, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800 space-y-2.5"
                >
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{col.label}</h4>
                    {col.subtitle && <p className="text-[11px] font-mono text-slate-500">{col.subtitle}</p>}
                  </div>
                  <dl className="space-y-1.5 text-xs">
                    {col.metrics.map((m, mi) => (
                      <div key={mi} className="flex flex-col border-t border-slate-200/70 dark:border-slate-800/70 pt-1.5">
                        <dt className="font-mono text-[10px] uppercase text-slate-500">{m.key}</dt>
                        <dd className="text-slate-800 dark:text-slate-200 font-medium">{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        );

      case 'diagram':
        return block.diagram ? <InteractiveDiagramBlock key={block.id} diagram={block.diagram} /> : null;

      case 'quiz':
        return block.quizQuestions ? (
          <InteractiveQuizPanel key={block.id} questions={block.quizQuestions} onQuizComplete={onQuizComplete} />
        ) : null;

      case 'reference':
        return (
          <div
            key={block.id}
            className="my-5 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2"
          >
            <span className="text-[10px] font-mono uppercase text-slate-500 font-bold">Chapter Sources</span>
            <ul className="space-y-1 text-xs">
              {(block.references || []).map((r, idx) => (
                <li key={idx}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
                  >
                    <span>{r.title}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <article className="space-y-5 sm:space-y-7">
      {isPreviewBanner && (
        <div className="px-4 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/35 text-xs font-mono text-amber-800 dark:text-amber-200 font-semibold">
          ADMIN PREVIEW MODE — Status: {chapter.status.toUpperCase()}
        </div>
      )}

      {/* Editorial Split Chapter Hero — Zero Overlapping Badges on Mobile & Desktop */}
      <header className="rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/95 shadow-sm">
        <div className="relative aspect-[16/9] sm:aspect-[21/9] lg:max-h-[400px] w-full bg-slate-100 dark:bg-slate-950 overflow-hidden">
          <img
            src={heroSrc}
            alt={chapter.heroImageAlt || chapter.title}
            onError={() => setHeroSrc(FALLBACK_EVOLUTION_IMG)}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/30 pointer-events-none" />

          <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold bg-sky-600 text-white shadow-sm shrink-0">
              Chapter {chapter.chapterNumber}
            </span>
            <span className="px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider bg-slate-950/75 backdrop-blur-xs border border-white/15 text-sky-200 truncate max-w-[68%]">
              {era?.title || chapter.eraTitle || `Era ${chapter.eraNumber || ''}`}
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:p-7 space-y-3 bg-white dark:bg-slate-900/95">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1 bg-sky-50 dark:bg-sky-500/15 text-sky-800 dark:text-sky-200 px-2.5 py-0.5 rounded-md border border-sky-200/80 dark:border-sky-400/25 font-semibold">
              <Clock className="w-3 h-3 text-sky-600 dark:text-sky-400 shrink-0" />
              <span>{chapter.timePeriod}</span>
            </span>
            <span className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 rounded-md border border-emerald-200/80 dark:border-emerald-500/30 font-semibold">
              <BookOpen className="w-3 h-3 shrink-0" />
              <span>~{chapter.estimatedReadMinutes} min read</span>
            </span>
            <EvidenceLevelBadge level={chapter.evidenceCategory} />
            <ImageTypeTag mediaType={chapter.heroImageType} />
          </div>

          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            {chapter.title}
          </h1>

          {chapter.subtitle && (
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
              {chapter.subtitle}
            </p>
          )}
        </div>

        {(chapter.heroImageCredit || chapter.heroImageSourceUrl) && (
          <div className="px-4 sm:px-6 py-2.5 bg-slate-50 dark:bg-slate-950/90 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-400">
            <span className="min-w-0">
              Visual Attribution: <strong className="text-slate-800 dark:text-slate-200">{chapter.heroImageCredit || 'Verified Archive'}</strong>
              {chapter.heroImageLicense ? ` · ${chapter.heroImageLicense}` : ''}
            </span>
            {chapter.heroImageSourceUrl && (
              <a
                href={chapter.heroImageSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 font-semibold shrink-0"
              >
                <span>Original Image Source</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        )}
      </header>

      {/* Editorial Body Column */}
      <div className="max-w-4xl mx-auto space-y-5">
        {chapter.introduction && (
          <p className="text-lg sm:text-xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed border-l-2 border-sky-500 pl-4">
            {chapter.introduction}
          </p>
        )}

        {/* Structured Content Blocks */}
        <div className="space-y-5">{(chapter.blocks || []).map(renderBlock)}</div>

        {/* Chronological Milestones */}
        {chapter.timeline && chapter.timeline.length > 0 && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 sm:p-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              <Layers className="w-4 h-4" />
              <span>When Did This Happen? · Chapter Timeline</span>
            </div>
            <div className="space-y-4 border-l-2 border-sky-500/35 pl-4">
              {chapter.timeline.map((t, idx) => (
                <div key={idx} className="space-y-0.5">
                  <span className="text-xs font-mono font-bold text-sky-700 dark:text-sky-300">{t.timeLabel}</span>
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    {t.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{t.detail}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Key Scientific Discoveries & Interesting Facts Grid */}
        {((chapter.discoveries && chapter.discoveries.length > 0) ||
          (chapter.interestingFacts && chapter.interestingFacts.length > 0)) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {chapter.discoveries && chapter.discoveries.length > 0 && (
              <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 space-y-3">
                <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <Microscope className="w-4 h-4 text-emerald-500" />
                  <span>Key Scientific Discoveries</span>
                </h2>
                <div className="space-y-3">
                  {chapter.discoveries.map((d, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-emerald-700 dark:text-emerald-300 font-semibold">
                        <span>{d.dateOrYear}</span>
                        {d.locationOrMission && <span className="text-slate-500 truncate">{d.locationOrMission}</span>}
                      </div>
                      <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">{d.title}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{d.detail}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {chapter.interestingFacts && chapter.interestingFacts.length > 0 && (
              <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 space-y-3">
                <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Did You Know?</span>
                </h2>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {chapter.interestingFacts.map((fact, idx) => (
                    <li
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800"
                    >
                      {fact}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {/* Scientific Evidence Foundation */}
        {chapter.scientificEvidence && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/75 p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-500" />
                <span>Primary Observational &amp; Empirical Evidence</span>
              </h2>
              <EvidenceLevelBadge level={chapter.evidenceCategory} />
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {chapter.scientificEvidence}
            </p>
          </section>
        )}

        {/* Interactive End-of-Chapter Quiz */}
        {chapter.quiz && chapter.quiz.length > 0 && (
          <InteractiveQuizPanel questions={chapter.quiz} onQuizComplete={onQuizComplete} />
        )}

        {/* Credible Scientific References */}
        {chapter.references && chapter.references.length > 0 && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 space-y-3">
            <h2 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
              Scientific References &amp; Further Reading
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {chapter.references.map((ref, idx) => (
                <a
                  key={ref.id || idx}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 flex items-center justify-between gap-2 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{ref.title}</p>
                    <p className="text-[11px] font-mono text-slate-500 truncate">
                      {ref.source}
                      {ref.year ? ` · ${ref.year}` : ''}
                    </p>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};
