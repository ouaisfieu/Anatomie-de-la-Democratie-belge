export interface Article {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  category: ArticleCategory;
  readingTime: number;
  keyTopics: string[];
  criticalKeywords: string[];
}

export type ArticleCategory =
  | 'analyse'
  | 'pedagogie'
  | 'citoyen'
  | 'dossier';

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  articles: string[];
  category: 'institution' | 'concept' | 'mecanisme' | 'acteur' | 'reforme';
}

export interface TimelineEvent {
  year: number;
  title: string;
  description: string;
  category: 'constitution' | 'scandale' | 'reforme' | 'citoyen' | 'crise';
  articleSlug?: string;
}

export interface TocEntry {
  id: string;
  text: string;
  level: number;
}
