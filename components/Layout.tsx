import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Menu, X, Facebook, Twitter, Instagram, Linkedin, Rocket } from 'lucide-react';

const Layout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { name: 'Accueil', path: '/' },
    { name: 'À Propos', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Blog', path: '/blog' },
    { name: 'Formations', path: '/training' },
    { name: 'Boutique', path: '/shop' },
    { name: 'Contact', path: '/contact' },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm transition-all duration-300">
        <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => navigate('/')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="bg-brand-600 text-white p-2 rounded-lg group-hover:bg-brand-700 transition-colors">
              <Rocket size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">
              VISION<span className="text-brand-600">360</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-6">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-brand-600 ${
                    isActive ? 'text-brand-600 font-bold' : 'text-gray-600'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/quote')}
              className="hidden sm:block bg-brand-600 text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-brand-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Demander un devis
            </button>
            
            <button
              className="xl:hidden p-2 text-gray-600 hover:text-gray-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="xl:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-lg animate-fade-in-down origin-top">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `text-lg font-medium py-2 px-4 rounded-lg transition-colors ${
                      isActive ? 'bg-brand-50 text-brand-600' : 'text-gray-600 hover:bg-gray-50'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <button
                onClick={() => {
                  navigate('/quote');
                  closeMenu();
                }}
                className="w-full bg-brand-600 text-white px-5 py-3 rounded-lg font-bold text-center mt-2 hover:bg-brand-700"
              >
                Demander un devis
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
             <div className="flex items-center gap-2 mb-4">
              <div className="bg-brand-600 text-white p-1.5 rounded">
                <Rocket size={20} />
              </div>
              <span className="text-lg font-bold">VISION<span className="text-brand-400">360</span></span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Nous propulsons votre entreprise vers de nouveaux sommets grâce à des stratégies marketing innovantes et un développement web de pointe.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="text-gray-400 hover:text-brand-400 transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Liens Rapides</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><NavLink to="/about" className="hover:text-white transition-colors">À Propos</NavLink></li>
              <li><NavLink to="/services" className="hover:text-white transition-colors">Nos Services</NavLink></li>
              <li><NavLink to="/portfolio" className="hover:text-white transition-colors">Réalisations</NavLink></li>
              <li><NavLink to="/blog" className="hover:text-white transition-colors">Blog & Actualités</NavLink></li>
              <li><NavLink to="/legal" className="hover:text-white transition-colors">Mentions Légales</NavLink></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-brand-400">📍</span>
                123 Avenue des Champs-Élysées, 75008 Paris
              </li>
              <li className="flex items-center gap-3">
                <span className="text-brand-400">📞</span>
                +33 1 23 45 67 89
              </li>
              <li className="flex items-center gap-3">
                <span className="text-brand-400">✉️</span>
                contact@vision360.fr
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-4">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Recevez nos dernières astuces marketing directement dans votre boîte mail.</p>
            <div className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="bg-gray-800 border border-gray-700 rounded px-4 py-2 text-sm focus:outline-none focus:border-brand-500 text-white placeholder-gray-500"
              />
              <button className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded text-sm font-semibold transition-colors">
                S'abonner
              </button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Agence Vision 360. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;