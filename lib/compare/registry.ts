import crunchIo from '@/content/compare/crunch-io';
import displayr from '@/content/compare/displayr';
import excel from '@/content/compare/excel';
import flextabs from '@/content/compare/flextabs';
import infotoolsHarmoni from '@/content/compare/infotools-harmoni';
import juliusAi from '@/content/compare/julius-ai';
import krossiq from '@/content/compare/krossiq';
import marketSight from '@/content/compare/marketsight';
import mtab from '@/content/compare/mtab';
import qResearchSoftware from '@/content/compare/q-research-software';
import qualtrics from '@/content/compare/qualtrics';
import rPython from '@/content/compare/r-python';
import spss from '@/content/compare/spss';
import surveyMonkey from '@/content/compare/surveymonkey';
import unicomIntelligence from '@/content/compare/unicom-intelligence';
import wincross from '@/content/compare/wincross';
import type { CompetitorCompare } from '@/lib/compare/types';

export { COMPARE_INDEX } from '@/content/compare/index-page';

const competitors: CompetitorCompare[] = [
  displayr,
  qResearchSoftware,
  spss,
  wincross,
  unicomIntelligence,
  crunchIo,
  marketSight,
  infotoolsHarmoni,
  mtab,
  krossiq,
  flextabs,
  qualtrics,
  surveyMonkey,
  juliusAi,
  excel,
  rPython,
];

const bySlug = new Map(competitors.map(competitor => [competitor.slug, competitor]));

export function getCompetitor(slug: string): CompetitorCompare | undefined {
  return bySlug.get(slug);
}

export function allCompetitors(): CompetitorCompare[] {
  return [...competitors];
}

export function allSlugs(): string[] {
  return competitors.map(competitor => competitor.slug);
}
