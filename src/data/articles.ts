import type { Article } from '../types';

import contentRapport from '../content/Etat_de_droit_et_Particratie_Consulaire_en_Belgique___Rapport_d\'Analyse_Prospective.md?raw';
import contentHemicycle from '../content/De_l\'Hemicycle_aux_Quartiers_Generaux___La_Metamorphose_de_la_Democratie_Belge.md?raw';
import contentPouvoirAgir from '../content/pouvoir-agir-citoyen.md?raw';
import contentTrajectoire from '../content/Democratie_belge___Particratie_et_Etat_de_droit.md?raw';
import contentDossier from '../content/compass_artifact_wf-95c82621-20f2-462d-b514-6efbd09cd195_text_markdown.md?raw';

function estimateReadingTime(content: string): number {
  const words = content.split(/\s+/).length;
  return Math.ceil(words / 250);
}

export const articles: Article[] = [
  {
    slug: 'particratie-consulaire',
    title: 'Etat de droit et Particratie Consulaire en Belgique',
    shortTitle: 'Particratie Consulaire',
    subtitle: 'Rapport d\'Analyse Prospective',
    description: 'Comment les presidents de partis, tels des consuls romains, ont capture les leviers du pouvoir au detriment du Parlement et de l\'Etat de droit.',
    category: 'analyse',
    readingTime: estimateReadingTime(contentRapport),
    keyTopics: ['particratie-consulaire', 'accord-de-coalition', 'etat-de-droit', 'separation-des-pouvoirs', 'projet-arizona'],
    criticalKeywords: ['menace', 'scandale', 'violation', 'abus', 'danger', 'declin', 'rupture', 'abdication', 'mepris', 'grippage'],
  },
  {
    slug: 'hemicycle-quartiers-generaux',
    title: 'De l\'Hemicycle aux Quartiers Generaux',
    shortTitle: 'Metamorphose Democratique',
    subtitle: 'La Metamorphose de la Democratie Belge',
    description: 'Du silence constitutionnel de 1831 a la domination des etats-majors partisans : le recit pedagogique de la mutation du pouvoir en Belgique.',
    category: 'pedagogie',
    readingTime: estimateReadingTime(contentHemicycle),
    keyTopics: ['silence-constitutionnel', 'discipline-de-parti', 'particratie-consulaire', 'accord-de-coalition', 'projet-arizona'],
    criticalKeywords: ['abdication', 'marginalisation', 'insecurite', 'imprevisiblite', 'deconnexion'],
  },
  {
    slug: 'pouvoir-agir-citoyen',
    title: 'Le pouvoir d\'agir citoyen en Belgique',
    shortTitle: 'Pouvoir Citoyen',
    subtitle: 'Entre laboratoire democratique et impasse particratique',
    description: 'La Belgique, pionniere mondiale de la democratie deliberative, reste une democratie imparfaite ou la participation politique effective est parmi les plus faibles d\'Europe.',
    category: 'citoyen',
    readingTime: estimateReadingTime(contentPouvoirAgir),
    keyTopics: ['democratie-deliberative', 'ostbelgien', 'education-permanente', 'mini-publics', 'senat-citoyen'],
    criticalKeywords: ['imparfaite', 'retrogradee', 'verrouillage', 'moratoire', 'retrecissement'],
  },
  {
    slug: 'trajectoire-democratique',
    title: 'Analyse de la trajectoire democratique de la Belgique',
    shortTitle: 'Trajectoire Democratique',
    subtitle: 'De la souverainete parlementaire a la particratie consulaire',
    description: 'Analyse academique exhaustive de la mutation structurelle du systeme politique belge, avec sources et references.',
    category: 'analyse',
    readingTime: estimateReadingTime(contentTrajectoire),
    keyTopics: ['particratie-consulaire', 'accord-de-coalition', 'cour-constitutionnelle', 'projet-arizona', 'etat-de-droit'],
    criticalKeywords: ['menace systemique', 'pente glissante', 'declin', 'abaissement', 'abdication', 'devoyer'],
  },
  {
    slug: 'democratie-en-question',
    title: 'La democratie belge en question',
    shortTitle: 'Dossier Complet',
    subtitle: 'Particratie, Etat de droit et pouvoir d\'agir citoyen en sept blocs',
    description: 'Le dossier le plus complet : corruption, cabinets ministeriels, intercommunales, contentieux strategique, commune, education citoyenne et fracture communautaire.',
    category: 'dossier',
    readingTime: estimateReadingTime(contentDossier),
    keyTopics: ['pantouflage', 'cabinets-ministeriels', 'intercommunales', 'contentieux-strategique', 'klimaatzaak', 'cordon-sanitaire', 'ostbelgien'],
    criticalKeywords: ['scandale', 'corruption', 'pillage', 'fraudul', 'secret', 'abus', 'condamn'],
  },
];

export const articleContents: Record<string, string> = {
  'particratie-consulaire': contentRapport,
  'hemicycle-quartiers-generaux': contentHemicycle,
  'pouvoir-agir-citoyen': contentPouvoirAgir,
  'trajectoire-democratique': contentTrajectoire,
  'democratie-en-question': contentDossier,
};

export function getArticle(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug);
}

export function getArticleContent(slug: string): string {
  return articleContents[slug] || '';
}

export const categoryLabels: Record<string, string> = {
  analyse: 'Analyse',
  pedagogie: 'Pedagogie',
  citoyen: 'Citoyennete',
  dossier: 'Dossier',
};

export const categoryColors: Record<string, string> = {
  analyse: 'text-sage-300 bg-sage-300/10 border-sage-300/20',
  pedagogie: 'text-lilac-300 bg-lilac-300/10 border-lilac-300/20',
  citoyen: 'text-emerald-300 bg-emerald-300/10 border-emerald-300/20',
  dossier: 'text-amber-300 bg-amber-300/10 border-amber-300/20',
};
