import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen, Scale, Users, Clock, Library, ChevronRight } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Accueil', icon: BookOpen },
  { to: '/dossiers', label: 'Dossiers', icon: Library },
  { to: '/chronologie', label: 'Chronologie', icon: Clock },
  { to: '/glossaire', label: 'Glossaire', icon: Scale },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div className="min-h-screen bg-dark-800 text-slate-200">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-dark-900/95 backdrop-blur-md border-b border-sage-400/10 shadow-lg shadow-dark-900/50'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Navigation principale">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center gap-3 group"
              aria-label="Accueil - Anatomie de la Democratie Belge"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sage-400 to-lilac-400 flex items-center justify-center transition-transform group-hover:scale-110">
                <Scale className="w-4 h-4 text-dark-900" />
              </div>
              <span className="font-serif font-bold text-lg hidden sm:block">
                <span className="text-sage-300">Anatomie</span>
                <span className="text-slate-400 mx-1">de la</span>
                <span className="text-lilac-300">Democratie</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-sage-300 bg-sage-300/10'
                        : 'text-slate-400 hover:text-sage-300 hover:bg-dark-600/50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <button
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-sage-300 hover:bg-dark-600/50 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="md:hidden bg-dark-700/98 backdrop-blur-lg border-t border-sage-400/10 animate-fade-in">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'text-sage-300 bg-sage-300/10'
                        : 'text-slate-400 hover:text-sage-300 hover:bg-dark-600/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                    <ChevronRight className="w-4 h-4 ml-auto opacity-40" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <main className="pt-16">
        {children}
      </main>

      <footer className="border-t border-dark-400/30 mt-24" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sage-400 to-lilac-400 flex items-center justify-center">
                  <Scale className="w-4 h-4 text-dark-900" />
                </div>
                <span className="font-serif font-bold text-lg text-slate-200">
                  Anatomie de la Democratie
                </span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
                Enquete documentee sur la particratie consulaire, l'erosion de l'etat de droit
                et les leviers du pouvoir d'agir citoyen en Belgique.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-sage-300 uppercase tracking-wider mb-4">
                Navigation
              </h3>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-500 hover:text-sage-300 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-lilac-300 uppercase tracking-wider mb-4">
                Themes cles
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/glossaire#particratie-consulaire" className="text-sm text-slate-500 hover:text-lilac-300 transition-colors">
                    Particratie consulaire
                  </Link>
                </li>
                <li>
                  <Link to="/glossaire#etat-de-droit" className="text-sm text-slate-500 hover:text-lilac-300 transition-colors">
                    Etat de droit
                  </Link>
                </li>
                <li>
                  <Link to="/glossaire#democratie-deliberative" className="text-sm text-slate-500 hover:text-lilac-300 transition-colors">
                    Democratie deliberative
                  </Link>
                </li>
                <li>
                  <Link to="/glossaire#contentieux-strategique" className="text-sm text-slate-500 hover:text-lilac-300 transition-colors">
                    Contentieux strategique
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-dark-400/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-600">
              Contenu documentaire a vocation informative et citoyenne.
              Sources academiques et institutionnelles citees dans chaque dossier.
            </p>
            <div className="flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-sage-400/60" />
              <span className="text-xs text-slate-600">
                Pour une democratie eclairee
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
