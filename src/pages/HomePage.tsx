import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Scale, ChevronDown } from 'lucide-react';
import { articles } from '../data/articles';
import { timelineEvents } from '../data/timeline';
import { ArticleCard } from '../components/ArticleCard';
import { KeyFigures } from '../components/KeyFigures';

export function HomePage() {
  const featuredArticle = articles[4];
  const otherArticles = articles.filter(a => a.slug !== featuredArticle.slug);
  const recentTimeline = timelineEvents.slice(-5).reverse();

  return (
    <article>
      <section
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        aria-label="Introduction"
      >
        <div className="absolute inset-0 bg-dark-800">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-sage-400/5 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-lilac-400/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-sage-400/3 to-transparent rounded-full" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sage-400/20 bg-sage-400/5 text-sage-300 text-sm font-medium mb-8 animate-fade-in">
            <Scale className="w-4 h-4" />
            Enquete documentee
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in-up">
            <span className="text-slate-100">Anatomie de la</span>
            <br />
            <span className="text-gradient-mixed">Democratie Belge</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto mb-4 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
            Comment les presidents de partis ont capture les leviers du pouvoir,
            fragilise l'etat de droit et reduit le Parlement a une chambre d'enregistrement.
          </p>

          <p className="text-base text-slate-500 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
            Cinq dossiers. Des centaines de sources. Un diagnostic sans concession
            sur la particratie consulaire et les leviers du pouvoir d'agir citoyen.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.35s' }}>
            <Link
              to="/dossiers"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sage-400 text-dark-900 font-semibold text-sm hover:bg-sage-300 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              Explorer les dossiers
            </Link>
            <Link
              to={`/dossier/${featuredArticle.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-lilac-400/30 text-lilac-300 font-medium text-sm hover:bg-lilac-400/10 transition-colors"
            >
              Dossier complet en 7 blocs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-20 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <ChevronDown className="w-5 h-5 text-sage-400/40 mx-auto animate-bounce" />
          </div>
        </div>
      </section>

      <KeyFigures />

      <section className="py-20" aria-label="Dossier principal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl font-bold text-slate-100 mb-3">
              Les dossiers
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Cinq analyses complementaires pour comprendre les mecanismes
              de la particratie belge et les voies de son depassement.
            </p>
          </div>

          <div className="mb-8">
            <ArticleCard article={featuredArticle} index={0} variant="featured" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherArticles.map((article, i) => (
              <ArticleCard key={article.slug} article={article} index={i + 1} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/dossiers"
              className="inline-flex items-center gap-2 text-sage-300 text-sm font-medium hover:text-sage-400 transition-colors"
            >
              Voir tous les dossiers
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-dark-700/30" aria-label="Chronologie">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl font-bold text-slate-100 mb-3">
              Moments charniere
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              De 1831 a 2025, les dates cles qui ont faconne la mutation
              du systeme politique belge.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sage-400/30 via-lilac-400/20 to-transparent" />

            {recentTimeline.map((event, i) => (
              <div
                key={event.year}
                className={`relative flex items-start gap-6 mb-10 ${
                  i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
              >
                <div className="hidden sm:block sm:w-1/2" />
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-sage-400 ring-4 ring-dark-700/80 z-10" />
                <div className="ml-10 sm:ml-0 sm:w-1/2 glass-card p-5 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl font-serif font-bold text-sage-300">
                      {event.year}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-200 mb-1.5">
                    {event.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/chronologie"
              className="inline-flex items-center gap-2 text-lilac-300 text-sm font-medium hover:text-lilac-400 transition-colors"
            >
              Chronologie complete
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20" aria-label="Appel a l'action">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <blockquote className="font-serif text-2xl sm:text-3xl text-slate-200 leading-relaxed mb-6 italic">
            "Le devoir de l'Etat de respecter et d'executer les decisions de justice definitives
            est le socle inalienable de notre liberte."
          </blockquote>
          <cite className="text-sm text-sage-300 not-italic block mb-8">
            Memorandum commun de la Cour constitutionnelle, la Cour de cassation
            et le Conseil d'Etat (2024)
          </cite>
          <Link
            to="/glossaire"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-sage-400/30 text-sage-300 font-medium text-sm hover:bg-sage-400/10 transition-colors"
          >
            Explorer le glossaire des concepts cles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </article>
  );
}
