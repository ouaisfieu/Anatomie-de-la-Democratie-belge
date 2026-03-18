import type { GlossaryTerm } from '../types';

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'particratie-consulaire',
    term: 'Particratie consulaire',
    definition: 'Regime ou les presidents de partis, tels des consuls romains, detiennent la realite du pouvoir executif : designation des ministres, controle de l\'agenda legislatif, arbitrage des crises. Le Parlement est reduit a une chambre d\'enregistrement.',
    articles: ['particratie-consulaire', 'hemicycle-quartiers-generaux', 'trajectoire-democratique'],
    category: 'concept',
  },
  {
    id: 'accord-de-coalition',
    term: 'Accord de coalition',
    definition: 'Pacte negocie entre etats-majors partisans qui definit le programme gouvernemental. Bien que juridiquement non contraignant, il s\'impose de fait comme une norme supra-legale aux ministres et deputes de la majorite.',
    articles: ['particratie-consulaire', 'hemicycle-quartiers-generaux', 'trajectoire-democratique'],
    category: 'mecanisme',
  },
  {
    id: 'etat-de-droit',
    term: 'Etat de droit',
    definition: 'Principe selon lequel l\'Etat est soumis a la loi, les citoyens beneficient de garanties contre l\'arbitraire et la justice est independante. En Belgique, ce principe est fragilise par la non-execution des decisions de justice et l\'hyperconcentration partisane du pouvoir.',
    articles: ['particratie-consulaire', 'trajectoire-democratique', 'democratie-en-question'],
    category: 'concept',
  },
  {
    id: 'silence-constitutionnel',
    term: 'Silence constitutionnel',
    definition: 'Absence deliberee de toute mention des partis politiques dans la Constitution de 1831. Ce silence, voulu par les peres fondateurs pour proteger l\'autonomie des elus, a paradoxalement permis aux partis de se developper sans controle.',
    articles: ['hemicycle-quartiers-generaux', 'trajectoire-democratique'],
    category: 'concept',
  },
  {
    id: 'mandat-imperatif',
    term: 'Mandat imperatif',
    definition: 'Interdit par l\'article 42 de la Constitution : un depute ne doit recevoir d\'ordres de personne et vote librement. En realite, la discipline de parti impose un vote de bloc qui vide cette interdiction de son contenu.',
    articles: ['hemicycle-quartiers-generaux', 'particratie-consulaire'],
    category: 'concept',
  },
  {
    id: 'discipline-de-parti',
    term: 'Discipline de parti',
    definition: 'Pratique par laquelle les partis imposent a leurs elus un vote conforme aux decisions du groupe parlementaire, sous peine de sanctions electorales ou d\'exclusion. Elle contredit l\'autonomie theorique du parlementaire.',
    articles: ['hemicycle-quartiers-generaux', 'particratie-consulaire', 'trajectoire-democratique'],
    category: 'mecanisme',
  },
  {
    id: 'affaires-courantes',
    term: 'Affaires courantes',
    definition: 'Coutume constitutionnelle non ecrite qui limite les pouvoirs d\'un gouvernement demissionnaire a l\'expedition des affaires urgentes. Elle revele que la legitimite gouvernementale depend organiquement du soutien partisan garanti par l\'accord de coalition.',
    articles: ['particratie-consulaire', 'trajectoire-democratique'],
    category: 'mecanisme',
  },
  {
    id: 'cordon-sanitaire',
    term: 'Cordon sanitaire',
    definition: 'Accord entre partis democratiques refusant toute alliance avec le Vlaams Belang (extreme droite). Unique au monde dans sa dimension mediatique en Belgique francophone. Protege la democratie mais exclut une partie significative de l\'electorat flamand.',
    articles: ['democratie-en-question', 'hemicycle-quartiers-generaux'],
    category: 'mecanisme',
  },
  {
    id: 'cour-constitutionnelle',
    term: 'Cour constitutionnelle',
    definition: 'Creee en 1980 comme Cour d\'arbitrage, elle controle la conformite des lois a la Constitution. L\'accord Arizona prevoit de renforcer son independance via des auditions publiques des candidats-juges.',
    articles: ['particratie-consulaire', 'trajectoire-democratique'],
    category: 'institution',
  },
  {
    id: 'democratie-deliberative',
    term: 'Democratie deliberative',
    definition: 'Modele ou les decisions politiques sont eclairees par la deliberation de citoyens tires au sort. La Belgique est pionniere mondiale via le modele d\'Ostbelgien et les commissions deliberatives parlementaires.',
    articles: ['pouvoir-agir-citoyen', 'democratie-en-question'],
    category: 'concept',
  },
  {
    id: 'ostbelgien',
    term: 'Ostbelgien (modele d\')',
    definition: 'Premiere region au monde a instaurer un dialogue citoyen permanent (decret du 25 fevrier 2019, adopte a l\'unanimite). Trois piliers : Conseil des citoyens (24 membres), Assemblees citoyennes thematiques, secretariat permanent.',
    articles: ['pouvoir-agir-citoyen', 'democratie-en-question'],
    category: 'reforme',
  },
  {
    id: 'mini-publics',
    term: 'Mini-publics',
    definition: 'Panels de citoyens tires au sort qui deliberent sur des enjeux specifiques. En Belgique : commissions deliberatives bruxelloises (15 elus + 45 citoyens), commissions wallonnes, dialogue citoyen d\'Ostbelgien.',
    articles: ['pouvoir-agir-citoyen', 'particratie-consulaire', 'trajectoire-democratique'],
    category: 'mecanisme',
  },
  {
    id: 'financement-partis',
    term: 'Financement public des partis',
    definition: 'Depuis la loi du 4 juillet 1989, les partis belges beneficient d\'un financement public qui leur confere un monopole financier. L\'accord Arizona prevoit la non-indexation des dotations pour la legislature 2025-2029.',
    articles: ['particratie-consulaire', 'hemicycle-quartiers-generaux', 'trajectoire-democratique'],
    category: 'mecanisme',
  },
  {
    id: 'intercommunales',
    term: 'Intercommunales',
    definition: 'Structures de cooperation entre communes gerant eau, energie, dechets, telecoms. Empire de 10 milliards d\'euros et 38 000 employes, souvent opaque et marque par des scandales (Nethys, Publipart, ISPPC).',
    articles: ['democratie-en-question'],
    category: 'institution',
  },
  {
    id: 'cabinets-ministeriels',
    term: 'Cabinets ministeriels',
    definition: 'Plus de 2 000 collaborateurs pour 54 ministres : cas unique en Europe. Ils court-circuitent l\'administration, servent de tremplin de carriere particratique et constituent un "gouvernement fantome".',
    articles: ['democratie-en-question'],
    category: 'institution',
  },
  {
    id: 'pantouflage',
    term: 'Pantouflage',
    definition: 'Passage d\'un responsable politique vers le secteur prive sans periode de carence. La Belgique est le seul pays d\'Europe occidentale a ne disposer d\'aucune regle en la matiere, comme le denoncent le GRECO, la Commission europeenne et l\'OCDE.',
    articles: ['democratie-en-question'],
    category: 'mecanisme',
  },
  {
    id: 'contentieux-strategique',
    term: 'Contentieux strategique',
    definition: 'Utilisation de la justice comme levier de transformation politique. Exemples : Klimaatzaak (climat), condamnations de Fedasil (asile), affaire 3M/PFAS, survol de Bruxelles.',
    articles: ['democratie-en-question', 'pouvoir-agir-citoyen'],
    category: 'mecanisme',
  },
  {
    id: 'klimaatzaak',
    term: 'Klimaatzaak',
    definition: 'Plus grande action climatique citoyenne au monde (58 586 co-plaignants). L\'arret de la cour d\'appel de Bruxelles (30 novembre 2023) impose une reduction de minimum 55% des emissions de GES d\'ici 2030.',
    articles: ['democratie-en-question'],
    category: 'acteur',
  },
  {
    id: 'projet-arizona',
    term: 'Projet Arizona (2025-2029)',
    definition: 'Accord de coalition federale porte par Bart De Wever. Prevoit la suppression du Senat, la reforme electorale, la sobriet mandataire et le renforcement de la Cour constitutionnelle.',
    articles: ['particratie-consulaire', 'hemicycle-quartiers-generaux', 'trajectoire-democratique'],
    category: 'reforme',
  },
  {
    id: 'senat-citoyen',
    term: 'Senat citoyen',
    definition: 'Proposition de transformer le Senat en assemblee citoyenne permanente de 75 a 150 personnes tirees au sort. Defendu par David Van Reybrouck et Marc Verdussen comme alternative a sa suppression pure.',
    articles: ['pouvoir-agir-citoyen', 'trajectoire-democratique'],
    category: 'reforme',
  },
  {
    id: 'education-permanente',
    term: 'Education permanente',
    definition: 'Reseau d\'environ 280 ASBL et 2 300 ETP en Federation Wallonie-Bruxelles. Infrastructure du pouvoir d\'agir citoyen, menacee par le gel budgetaire et le moratoire sur les nouvelles reconnaissances.',
    articles: ['pouvoir-agir-citoyen', 'democratie-en-question'],
    category: 'institution',
  },
  {
    id: 'separation-des-pouvoirs',
    term: 'Separation des pouvoirs',
    definition: 'Principe fondamental de l\'Etat de droit selon lequel les pouvoirs legislatif, executif et judiciaire doivent etre independants. En Belgique, cette separation est mise a mal par la domination partisane sur le Parlement et les tentatives de pressions sur la justice.',
    articles: ['particratie-consulaire', 'trajectoire-democratique'],
    category: 'concept',
  },
  {
    id: 'nethys-publifin',
    term: 'Nethys/Publifin',
    definition: 'Plus vaste scandale de gouvernance publique de l\'histoire belge recente. Remunerations abusives (960 000 euros/an), indemnites de retention secretes (18,6 M euros), ventes frauduleuses de filiales, compte secret de 38,7 M euros.',
    articles: ['democratie-en-question'],
    category: 'acteur',
  },
  {
    id: 'fracture-communautaire',
    term: 'Fracture communautaire',
    definition: 'Division linguistique structurelle de la Belgique : aucun media national, aucun parti national (sauf PTB/PVDA), pas de circonscription federale. Empeche l\'emergence d\'un contre-pouvoir citoyen a l\'echelle du pays.',
    articles: ['democratie-en-question', 'pouvoir-agir-citoyen'],
    category: 'concept',
  },
  {
    id: 'g1000',
    term: 'G1000',
    definition: 'Initiative citoyenne lancee par David Van Reybrouck en 2011 pendant la crise des 541 jours sans gouvernement. 1 000 citoyens ont delibere a Tour & Taxis, mais aucune recommandation n\'a ete suivie d\'effet legislatif.',
    articles: ['pouvoir-agir-citoyen', 'democratie-en-question'],
    category: 'acteur',
  },
];

export function getGlossaryTerm(id: string): GlossaryTerm | undefined {
  return glossaryTerms.find(t => t.id === id);
}

export function getTermsByArticle(articleSlug: string): GlossaryTerm[] {
  return glossaryTerms.filter(t => t.articles.includes(articleSlug));
}

export const glossaryCategories: Record<string, string> = {
  concept: 'Concepts',
  institution: 'Institutions',
  mecanisme: 'Mecanismes',
  acteur: 'Acteurs',
  reforme: 'Reformes',
};
