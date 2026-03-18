import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, BookOpen, ArrowRight } from 'lucide-react';
import { glossaryTerms, glossaryCategories } from '../data/glossary';

export function GlossaryPage() {
  const location = useLocation();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const termRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      setTimeout(() => {
        termRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }, [location.hash]);

  const filtered = glossaryTerms
    .filter(term => {
      const matchSearch = search
        ? term.term.toLowerCase().includes(search.toLowerCase()) ||
          term.definition.toLowerCase().includes(search.toLowerCase())
        : true;
      const matchCategory = activeCategory ? term.category === activeCategory : true;
      return matchSearch && matchCategory;
    })
    .sort((a, b) => a.term.localeCompare(b.term, 'fr'));

  const highlightedId = location.hash?.slice(1);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'Glossaire de la democratie belge',
    description: 'Definitions des concepts cles lies a la particratie, l\'etat de droit et le pouvoir citoyen en Belgique.',
    inLanguage: 'fr',
    hasDefinedTerm: glossaryTerms.map(t => ({
      '@type': 'DefinedTerm',
      name: t.term,
      description: t.definition,
    })),
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mb-14">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-slate-100 mb-4">
          Glossaire
        </h1>
        <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
          Les concepts essentiels pour comprendre les mecanismes de la particratie belge
          et les leviers du renouveau democratique. Chaque terme renvoie aux dossiers
          qui l'analysent en detail.
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="search"
            placeholder="Rechercher un concept..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-dark-600/60 border border-dark-400/30 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-sage-400/40 focus:ring-1 focus:ring-sage-400/20 transition-all"
            aria-label="Rechercher un concept dans le glossaire"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeCategory === null
                ? 'bg-sage-400/15 text-sage-300 border border-sage-400/30'
                : 'text-slate-500 hover:text-slate-300 border border-transparent'
            }`}
          >
            Tous
          </button>
          {Object.entries(glossaryCategories).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key === activeCategory ? null : key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeCategory === key
                  ? 'bg-lilac-400/15 text-lilac-300 border border-lilac-400/30'
                  : 'text-slate-500 hover:text-slate-300 border border-transparent'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map(term => {
          const isHighlighted = term.id === highlightedId;
          return (
            <div
              key={term.id}
              id={term.id}
              ref={el => { termRefs.current[term.id] = el; }}
              className={`glass-card p-6 rounded-xl transition-all scroll-mt-24 ${
                isHighlighted ? 'ring-2 ring-sage-400/40 border-sage-400/30' : ''
              }`}
            >
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <h2 className="font-serif text-lg font-bold text-sage-300">
                  {term.term}
                </h2>
                <span className="text-xs px-2 py-0.5 rounded-full bg-lilac-400/10 text-lilac-300 border border-lilac-400/20">
                  {glossaryCategories[term.category]}
                </span>
              </div>

              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                {term.definition}
              </p>

              {term.articles.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-slate-600" />
                  {term.articles.map(slug => (
                    <Link
                      key={slug}
                      to={`/dossier/${slug}`}
                      className="inline-flex items-center gap-1 text-xs text-sage-400/70 hover:text-sage-300 transition-colors"
                    >
                      {slug.replace(/-/g, ' ')}
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-500">Aucun concept ne correspond a votre recherche.</p>
        </div>
      )}
    </div>
  );
}
