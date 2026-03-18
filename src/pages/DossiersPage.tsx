import { articles } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';

export function DossiersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mb-14">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-slate-100 mb-4">
          Les dossiers
        </h1>
        <p className="text-lg text-slate-400 leading-relaxed">
          Cinq enquetes documentees pour comprendre la mutation structurelle
          de la democratie belge, de la particratie consulaire aux innovations
          citoyennes.
        </p>
      </div>

      <div className="space-y-6">
        {articles.map((article, i) => (
          <ArticleCard key={article.slug} article={article} index={i} variant="featured" />
        ))}
      </div>
    </div>
  );
}
