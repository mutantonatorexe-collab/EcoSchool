import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Menu, X } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Главная' },
  { path: '/learn', label: 'Учимся' },
  { path: '/quizzes', label: 'Викторины' },
  { path: '/map', label: 'Карта' },
  { path: '/tips', label: 'Советы' },
  { path: '/forum', label: 'Форум' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-200 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <Leaf className="w-7 h-7 text-green-500" />
              <span className="text-xl font-bold text-green-600">ЭкоШкола</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'bg-green-500 text-white'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <nav className="flex flex-col p-4 gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'bg-green-500 text-white'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Description */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="w-6 h-6 text-green-400" />
                <span className="text-lg font-bold text-white">ЭкоШкола</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Образовательный веб-портал для продвижения экологического образования среди подростков. Создан учащимися 9А класса МБОУ СОШ №4 г. Великий Устюг.
              </p>
            </div>

            {/* Sections */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Разделы</h4>
              <nav className="flex flex-col gap-2">
                {navItems.slice(1).map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="text-sm text-gray-400 hover:text-green-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* License */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Лицензия</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Материалы сайта распространяются под лицензией{' '}
                <a
                  href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 hover:text-green-300"
                >
                  CC BY-NC-SA 4.0
                </a>
                . Свободное использование в некоммерческих целях с указанием авторства.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <p className="text-sm text-gray-500">
              © 2025 ЭкоШкола. Проект учащихся 9А класса МБОУ СОШ №4 г. Великий Устюг.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
