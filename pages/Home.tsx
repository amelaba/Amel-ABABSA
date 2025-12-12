import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, TrendingUp, Users, Award, Zap } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-16 md:gap-24 pb-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 to-blue-900 text-white pt-24 pb-32 overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="#FFFFFF" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,79.6,-46.9C87.4,-34.7,90.1,-20.4,85.8,-7.1C81.5,6.2,70.2,18.5,59.6,29.1C49,39.7,39.1,48.6,28.2,55.3C17.3,62,5.4,66.5,-5.4,65.7C-16.2,64.9,-25.9,58.8,-36.8,51.8C-47.7,44.8,-59.8,36.9,-68.8,26.1C-77.8,15.3,-83.7,1.6,-80.6,-10.8C-77.5,-23.2,-65.4,-34.3,-53.4,-42.6C-41.4,-50.9,-29.5,-56.4,-17.4,-60.1C-5.3,-63.8,7,-65.7,20.4,-65.7" transform="translate(100 100)" />
            </svg>
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
              Propulsez votre <span className="text-brand-400">Croissance</span> Digitale
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
              Agence Vision 360 transforme votre présence en ligne avec des stratégies marketing percutantes et des solutions web sur-mesure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('/services')}
                className="bg-brand-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-500 transition-all shadow-lg hover:shadow-brand-500/30 flex items-center justify-center gap-2"
              >
                Commencer maintenant <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => navigate('/quote')}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-brand-900 transition-all"
              >
                Demander un devis
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Values / Advantages */}
      <section className="container mx-auto px-4 md:px-8 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: TrendingUp, title: "Croissance Rapide", desc: "Stratégies orientées ROI pour maximiser vos revenus dès le premier mois." },
            { icon: Award, title: "Expertise Certifiée", desc: "Une équipe d'experts primés dans le marketing et le développement." },
            { icon: Zap, title: "Innovation Constante", desc: "Utilisation des dernières technologies et IA pour garder une longueur d'avance." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow">
              <div className="bg-brand-50 w-16 h-16 rounded-full flex items-center justify-center text-brand-600 mb-6">
                <item.icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Services */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-600 font-bold uppercase tracking-wider text-sm">Nos Expertises</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">Solutions Complètes pour votre Entreprise</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Marketing Digital",
                img: "https://picsum.photos/seed/marketing/600/400",
                desc: "Gestion réseaux sociaux, Publicité (Ads), SEO et Emailing.",
                link: "/services"
              },
              {
                title: "Création de Contenu",
                img: "https://picsum.photos/seed/content/600/400",
                desc: "Production vidéo, photographie professionnelle et graphisme.",
                link: "/services"
              },
              {
                title: "Développement Web",
                img: "https://picsum.photos/seed/webdev/600/400",
                desc: "Sites vitrines performants, E-commerce et applications web.",
                link: "/services"
              }
            ].map((service, i) => (
              <div key={i} className="group rounded-2xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-xl transition-all">
                <div className="h-48 overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.desc}</p>
                  <Link to={service.link} className="text-brand-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
                    En savoir plus <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Testimonials Snippet */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Ce que disent nos clients</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
             <div className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="flex gap-1 text-yellow-400 mb-4">{'★★★★★'}</div>
                <p className="text-gray-700 italic mb-6">"Vision 360 a complètement transformé notre image de marque. Nos ventes ont augmenté de 40% en 3 mois."</p>
                <div className="flex items-center gap-4">
                  <img src="https://picsum.photos/seed/user1/50/50" className="w-12 h-12 rounded-full" alt="Client" />
                  <div>
                    <h4 className="font-bold">Sophie Martin</h4>
                    <p className="text-sm text-gray-500">CEO, Mode Paris</p>
                  </div>
                </div>
             </div>
             <div className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="flex gap-1 text-yellow-400 mb-4">{'★★★★★'}</div>
                <p className="text-gray-700 italic mb-6">"Une équipe réactive, professionnelle et créative. Le nouveau site web est magnifique."</p>
                <div className="flex items-center gap-4">
                  <img src="https://picsum.photos/seed/user2/50/50" className="w-12 h-12 rounded-full" alt="Client" />
                  <div>
                    <h4 className="font-bold">Thomas Dubois</h4>
                    <p className="text-sm text-gray-500">Directeur, TechStart</p>
                  </div>
                </div>
             </div>
          </div>
          <div className="text-center mt-10">
            <Link to="/testimonials" className="text-brand-600 font-semibold hover:underline">Voir tous les avis</Link>
          </div>
        </div>
      </section>

      {/* Partners / Trust */}
      <section className="container mx-auto px-4 md:px-8 text-center">
        <p className="text-gray-500 font-medium mb-8">ILS NOUS FONT CONFIANCE</p>
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {['Google', 'Shopify', 'Meta', 'Hubspot', 'Stripe'].map((logo, i) => (
            <span key={i} className="text-2xl font-bold text-gray-800">{logo}</span>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 md:px-8 mb-12">
        <div className="bg-brand-600 rounded-3xl p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Prêt à passer au niveau supérieur ?</h2>
            <p className="text-brand-100 text-lg mb-8 max-w-2xl mx-auto">
              Ne laissez pas vos concurrents prendre de l'avance. Contactez-nous dès aujourd'hui pour une consultation gratuite.
            </p>
            <button 
              onClick={() => navigate('/contact')}
              className="bg-white text-brand-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Discuter de mon projet
            </button>
          </div>
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        </div>
      </section>
    </div>
  );
};

export default Home;