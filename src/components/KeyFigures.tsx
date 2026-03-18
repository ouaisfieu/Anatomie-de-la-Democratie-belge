import { TrendingDown, AlertTriangle, Users, Gavel, Building2, BarChart3 } from 'lucide-react';

const figures = [
  {
    value: '69/100',
    label: 'Score Transparency International 2024',
    detail: 'Contre 77/100 en 2016',
    icon: TrendingDown,
    color: 'text-amber-400',
  },
  {
    value: '5/10',
    label: 'Score de participation politique (EIU)',
    detail: '36e mondial, "democratie imparfaite"',
    icon: BarChart3,
    color: 'text-red-400',
  },
  {
    value: '8 800+',
    label: 'Condamnations de Fedasil',
    detail: 'Depuis 2021, pour non-accueil',
    icon: Gavel,
    color: 'text-amber-300',
  },
  {
    value: '2 000+',
    label: 'Cabinettards',
    detail: 'Pour 54 ministres, cas unique en Europe',
    icon: Building2,
    color: 'text-lilac-300',
  },
  {
    value: '66%',
    label: 'Universitaires a la Chambre',
    detail: 'Deconnexion sociologique du Parlement',
    icon: Users,
    color: 'text-sage-300',
  },
  {
    value: '40%',
    label: 'Belges en vulnerabilite numerique',
    detail: 'Plus forte inegalite d\'Europe occidentale',
    icon: AlertTriangle,
    color: 'text-red-300',
  },
];

export function KeyFigures() {
  return (
    <section className="py-20" aria-label="Chiffres cles">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl font-bold text-slate-100 mb-3">
            Les chiffres qui interpellent
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Derriere la facade institutionnelle, des indicateurs convergents signalent
            l'erosion de la qualite democratique belge.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {figures.map((fig, i) => {
            const Icon = fig.icon;
            return (
              <div
                key={i}
                className="key-figure-highlight group hover:scale-[1.02] transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2.5 rounded-xl bg-dark-600/60 ${fig.color} transition-colors`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`text-2xl font-bold font-serif ${fig.color} mb-1`}>
                      {fig.value}
                    </div>
                    <div className="text-sm font-medium text-slate-200 mb-1">
                      {fig.label}
                    </div>
                    <div className="text-xs text-slate-500">
                      {fig.detail}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
