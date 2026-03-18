import { useParams, Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, ArrowRight, Clock, Tag, List, X, ChevronUp } from 'lucide-react';
import { getArticle, getArticleContent, articles, categoryLabels, categoryColors } from '../data/articles';
import { getTermsByArticle } from '../data/glossary';
import { MarkdownRenderer, extractHeadings } from '../components/MarkdownRenderer';
import { ScrollProgress } from '../components/ScrollProgress';

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const [tocOpen, setTocOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const article = slug ? getArticle(slug) : undefined;
  const content = slug ? getArticleContent(slug) : '';
  const headings = useMemo(() => extractHeadings(content), [content]);
  const relatedTerms = slug ? getTermsByArticle(slug) : [];

  const currentIndex = articles.findIndex(a => a.slug === slug);
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle = currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location.hash]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-80px 0px -70% 0px' }
    );

    for (const heading of headings) {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  useEffect(() => {
    const handler = () => setShowBackToTop(window.scrollY > 800);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-32 text-center">
        <h1 className="font-serif text-3xl text-slate-200 mb-4">Dossier introuvable</h1>
        <p className="text-slate-400 mb-8">Ce dossier n'existe pas ou a ete deplace.</p>
        <Link to="/dossiers" className="text-sage-300 hover:text-sage-400 transition-colors">
          Retour aux dossiers
        </Link>
      </div>
    );
  }

  const colors = categoryColors[article.category] || categoryColors.analyse;
  const tocHeadings = headings.filter(h => h.level <= 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    articleSection: categoryLabels[article.category],
    inLanguage: 'fr',
    about: article.keyTopics.map(t => ({
      '@type': 'Thing',
      name: t.replace(/-/g, ' '),
    })),
    timeRequired: `PT${article.readingTime}M`,
  };

  return (
    <>
      <ScrollProgress />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative">
        <section className="pt-12 pb-10 border-b border-dark-400/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8" aria-label="Fil d'Ariane">
              <Link to="/" className="hover:text-sage-300 transition-colors">Accueil</Link>
              <span>/</span>
              <Link to="/dossiers" className="hover:text-sage-300 transition-colors">Dossiers</Link>
              <span>/</span>
              <span className="text-slate-300 truncate">{article.shortTitle}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${colors}`}>
                <Tag className="w-3 h-3" />
                {categoryLabels[article.category]}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                {article.readingTime} min de lecture
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 leading-tight mb-4">
              {article.title}
            </h1>

            {article.subtitle && (
              <p className="text-xl text-lilac-300/70 mb-6 font-serif">
                {article.subtitle}
              </p>
            )}

            <p className="text-base text-slate-400 leading-relaxed max-w-3xl">
              {article.description}
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="lg:grid lg:grid-cols-[1fr_280px] lg:gap-10">
            <article className="min-w-0 max-w-none lg:max-w-3xl" role="main">
              <MarkdownRenderer
                content={content}
                enableGlossary={true}
                enableCriticalHighlight={true}
                criticalKeywords={article.criticalKeywords}
              />

              {relatedTerms.length > 0 && (
                <aside className="mt-16 pt-8 border-t border-dark-400/30" aria-label="Concepts cles de ce dossier">
                  <h2 className="font-serif text-xl text-sage-300 mb-5">Concepts cles de ce dossier</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {relatedTerms.slice(0, 8).map(term => (
                      <Link
                        key={term.id}
                        to={`/glossaire#${term.id}`}
                        className="glass-card p-4 rounded-xl hover:border-sage-400/20 transition-all group"
                      >
                        <h3 className="text-sm font-semibold text-sage-300 group-hover:text-sage-200 mb-1">
                          {term.term}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2">
                          {term.definition}
                        </p>
                      </Link>
                    ))}
                  </div>
                </aside>
              )}

              <nav className="mt-16 pt-8 border-t border-dark-400/30 grid grid-cols-1 sm:grid-cols-2 gap-4" aria-label="Articles precedent et suivant">
                {prevArticle ? (
                  <Link
                    to={`/dossier/${prevArticle.slug}`}
                    className="glass-card p-5 rounded-xl hover:border-sage-400/15 transition-all group"
                  >
                    <span className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Precedent
                    </span>
                    <span className="text-sm font-medium text-slate-300 group-hover:text-sage-300 transition-colors">
                      {prevArticle.shortTitle}
                    </span>
                  </Link>
                ) : <div />}
                {nextArticle && (
                  <Link
                    to={`/dossier/${nextArticle.slug}`}
                    className="glass-card p-5 rounded-xl hover:border-sage-400/15 transition-all group text-right"
                  >
                    <span className="flex items-center justify-end gap-2 text-xs text-slate-500 mb-2">
                      Suivant
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm font-medium text-slate-300 group-hover:text-sage-300 transition-colors">
                      {nextArticle.shortTitle}
                    </span>
                  </Link>
                )}
              </nav>
            </article>

            <aside className="hidden lg:block" aria-label="Table des matieres">
              <div className="sticky top-24">
                <h3 className="text-xs font-semibold text-sage-300/70 uppercase tracking-wider mb-4">
                  Sommaire
                </h3>
                <nav className="space-y-1 max-h-[calc(100vh-160px)] overflow-y-auto pr-2">
                  {tocHeadings.map((heading) => (
                    <a
                      key={heading.id}
                      href={`#${heading.id}`}
                      className={`toc-link block text-xs leading-relaxed py-1 transition-colors ${
                        heading.level === 3 ? 'pl-5' : 'pl-3'
                      } ${
                        activeSection === heading.id
                          ? 'active'
                          : 'text-slate-500 hover:text-slate-300'
                      }`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      {heading.text}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          </div>
        </div>

        <button
          className={`lg:hidden fixed bottom-6 right-6 z-40 p-3 rounded-full bg-dark-600/90 backdrop-blur-sm border border-sage-400/20 text-sage-300 shadow-lg transition-all ${
            tocOpen ? 'rotate-45' : ''
          }`}
          onClick={() => setTocOpen(!tocOpen)}
          aria-label="Table des matieres"
        >
          {tocOpen ? <X className="w-5 h-5" /> : <List className="w-5 h-5" />}
        </button>

        {tocOpen && (
          <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-dark-700/98 backdrop-blur-lg border-t border-sage-400/10 max-h-[60vh] overflow-y-auto animate-slide-in-left">
            <div className="p-6">
              <h3 className="text-xs font-semibold text-sage-300/70 uppercase tracking-wider mb-4">
                Sommaire
              </h3>
              <nav className="space-y-2">
                {tocHeadings.map((heading) => (
                  <a
                    key={heading.id}
                    href={`#${heading.id}`}
                    className={`block text-sm py-1.5 transition-colors ${
                      heading.level === 3 ? 'pl-5 text-slate-500' : 'text-slate-300'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      setTocOpen(false);
                      setTimeout(() => {
                        document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth' });
                      }, 200);
                    }}
                  >
                    {heading.text}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        )}

        {showBackToTop && (
          <button
            className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-dark-600/90 backdrop-blur-sm border border-lilac-400/20 text-lilac-300 shadow-lg transition-all hover:bg-dark-500/90"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Retour en haut"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        )}
      </div>
    </>
  );
}
