import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Tag } from 'lucide-react';
import type { Article } from '../types';
import { categoryLabels, categoryColors } from '../data/articles';

interface Props {
  article: Article;
  index: number;
  variant?: 'default' | 'featured';
}

export function ArticleCard({ article, index, variant = 'default' }: Props) {
  const isFeatured = variant === 'featured';
  const colors = categoryColors[article.category] || categoryColors.analyse;

  return (
    <Link
      to={`/dossier/${article.slug}`}
      className={`group block rounded-2xl transition-all duration-300 hover:-translate-y-1 ${
        isFeatured
          ? 'glass-card p-8 hover:border-sage-400/20'
          : 'glass-card p-6 hover:border-sage-400/15'
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
      aria-label={`Lire : ${article.title}`}
    >
      <div className="flex items-center gap-3 mb-4">
        <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${colors}`}>
          <Tag className="w-3 h-3" />
          {categoryLabels[article.category]}
        </span>
        <span className="flex items-center gap-1 text-xs text-slate-500">
          <Clock className="w-3 h-3" />
          {article.readingTime} min
        </span>
      </div>

      <h3 className={`font-serif font-bold leading-tight mb-3 transition-colors group-hover:text-sage-300 ${
        isFeatured ? 'text-2xl text-slate-100' : 'text-xl text-slate-200'
      }`}>
        {article.title}
      </h3>

      {article.subtitle && (
        <p className={`text-lilac-300/70 mb-3 ${isFeatured ? 'text-base' : 'text-sm'}`}>
          {article.subtitle}
        </p>
      )}

      <p className={`text-slate-400 leading-relaxed mb-5 ${isFeatured ? 'text-base' : 'text-sm'}`}>
        {article.description}
      </p>

      <div className="flex items-center gap-2 text-sage-400 text-sm font-medium group-hover:gap-3 transition-all">
        Lire le dossier
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
