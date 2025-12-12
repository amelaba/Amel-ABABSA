import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Smartphone, Video, Code, BarChart, PenTool, Globe } from 'lucide-react';

const Services: React.FC = () => {
  const navigate = useNavigate();

  const services = [
    {
      category: "Marketing Digital",
      icon: <BarChart size={40} />,
      items: [
        { title: "Social Media Management", desc: "Gestion complète de vos réseaux (Insta, LinkedIn, TikTok) pour engager votre communauté." },
        { title: "Publicité (Ads)", desc: "Campagnes Facebook, Instagram & Google Ads optimisées pour le ROI." },
        { title: "SEO & Content", desc: "Référencement naturel pour apparaître en premier sur Google." }
      ]
    },
    {
      category: "Création de Contenu",
      icon: <Video size={40} />,
      items: [
        { title: "Production Vidéo", desc: "Clips promotionnels, interviews et reels dynamiques." },
        { title: "Photographie", desc: "Shooting produits et corporate haute définition." },
        { title: "Design Graphique", desc: "Identité visuelle, logos et supports marketing." }
      ]
    },
    {
      category: "Développement Web",
      icon: <Code size={40} />,
      items: [
        { title: "Sites Vitrines", desc: "Sites modernes et responsives pour présenter votre activité." },
        { title: "E-commerce", desc: "Boutiques en ligne Shopify ou WooCommerce performantes." },
        { title: "Applications Web", desc: "Solutions sur-mesure pour vos besoins métiers spécifiques." }
      ]
    }
  ];

  return (
    <div className="py-20 container mx-auto px-4 md:px-8">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Nos Solutions</h1>
        <p className="text-xl text-gray-600">Une approche à 360° pour couvrir tous vos besoins digitaux, de la stratégie à l'exécution technique.</p>
      </div>

      <div className="space-y-24">
        {services.map((service, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100">
            <div className="flex items-center gap-4 mb-10 pb-6 border-b border-gray-100">
              <div className="text-brand-600 bg-brand-50 p-4 rounded-2xl">
                {service.icon}
              </div>
              <h2 className="text-3xl font-bold text-gray-900">{service.category}</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {service.items.map((item, itemIdx) => (
                <div key={itemIdx} className="bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-gray-200">
                  <h3 className="text-xl font-bold mb-3 text-gray-800">{item.title}</h3>
                  <p className="text-gray-600 mb-6 text-sm leading-relaxed">{item.desc}</p>
                  <button 
                    onClick={() => navigate('/quote')}
                    className="text-brand-600 text-sm font-bold uppercase tracking-wider hover:text-brand-800"
                  >
                    Demander un devis
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;