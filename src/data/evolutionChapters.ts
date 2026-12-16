import type { EvolutionChapter } from '../types/evolution';
import { EVOLUTION_ERAS_DATA } from './evolutionEras';
import { EVOLUTION_CHAPTERS_PART1 } from './evolutionChaptersPart1';
import { EVOLUTION_CHAPTERS_PART2A } from './evolutionChaptersPart2A';
import { EVOLUTION_CHAPTERS_PART2B } from './evolutionChaptersPart2B';
import { EVOLUTION_CHAPTERS_MISSING_PART1 } from './evolutionChaptersMissingPart1';
import { EVOLUTION_CHAPTERS_MISSING_PART2A } from './evolutionChaptersMissingPart2A';
import { EVOLUTION_CHAPTERS_MISSING_PART2B } from './evolutionChaptersMissingPart2B';

export const EVOLUTION_CHAPTERS_DATA: EvolutionChapter[] = [
  ...EVOLUTION_CHAPTERS_PART1,
  ...EVOLUTION_CHAPTERS_PART2A,
  ...EVOLUTION_CHAPTERS_PART2B,
  ...EVOLUTION_CHAPTERS_MISSING_PART1,
  ...EVOLUTION_CHAPTERS_MISSING_PART2A,
  ...EVOLUTION_CHAPTERS_MISSING_PART2B,
].sort((a, b) => a.sortOrder - b.sortOrder || a.chapterNumber - b.chapterNumber);

export const EVOLUTION_100_ROADMAP_OUTLINE: {
  eraId: string;
  eraNumber: number;
  range: string;
  plannedMilestones: string[];
}[] = EVOLUTION_ERAS_DATA.map((era) => {
  const eraChapters = EVOLUTION_CHAPTERS_DATA.filter((ch) => ch.eraId === era.id).sort(
    (a, b) => a.chapterNumber - b.chapterNumber,
  );
  return {
    eraId: era.id,
    eraNumber: era.eraNumber,
    range: era.chapterRange,
    plannedMilestones: eraChapters.map((ch) => `${ch.chapterNumber}. ${ch.title}`),
  };
});
