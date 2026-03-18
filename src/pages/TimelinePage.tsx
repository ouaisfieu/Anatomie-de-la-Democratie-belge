import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { timelineEvents, categoryStyles } from '../data/timeline';

export function TimelinePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Chronologie de la democratie belge',
    description: 'Les dates cles de l\'evolution democratique et constitutionnelle de la Belgique, de 1831 a 2025.',
    itemListElement: timelineEvents.map((event, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${event.year} - ${event.title}`,
      description: event.description,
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
          Chronologie
        </h1>
        <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
          De la Constitution de 1831 a la coalition Arizona de 2025, les moments
          charniere qui ont faconne et parfois fracture la democratie belge.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-12">
        {Object.entries(categoryStyles).map(([key, style]) => (
          <span
            key={key}
            className={`inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full ${style.bg} ${style.color}`}
          >
            <span className={`w-2 h-2 rounded-full ${style.color} opacity-70`} style={{ backgroundColor: 'currentColor' }} />
            {style.label}
          </span>
        ))}
      </div>

      <div className="relative">
        <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-sage-400/40 via-lilac-400/20 to-dark-600" />

        {timelineEvents.map((event, i) => {
          const style = categoryStyles[event.category];
          return (
            <div key={i} className="relative flex items-start gap-6 sm:gap-8 mb-8 group">
              <div className="relative z-10 flex-shrink-0 w-12 sm:w-16 flex justify-center">
                <div
                  className={`w-3 h-3 rounded-full ring-4 ring-dark-800 transition-all group-hover:scale-125 ${style.color}`}
                  style={{ backgroundColor: 'currentColor' }}
                />
              </div>

              <div className="flex-1 glass-card p-5 sm:p-6 rounded-xl group-hover:border-sage-400/15 transition-all -mt-1">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-slate-200">
                    {event.year}
                  </span>
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${style.bg} ${style.color}`}>
                    {style.label}
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-semibold text-slate-100 mb-2">
                  {event.title}
                </h2>

                <p className="text-sm text-slate-400 leading-relaxed mb-3">
                  {event.description}
                </p>

                {event.articleSlug && (
                  <Link
                    to={`/dossier/${event.articleSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs text-sage-400/80 hover:text-sage-300 transition-colors"
                  >
                    Lire le dossier
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
