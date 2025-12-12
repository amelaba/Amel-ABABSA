import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Portfolio: React.FC = () => {
  const projects = [
    {
      id: 1,
      client: "BioTech France",
      category: "Rebranding & Web",
      image: "https://picsum.photos/seed/p1/800/600",
      result: "+150% de trafic"
    },
    {
      id: 2,
      client: "Restaurant Le Gourmet",
      category: "Social Media",
      image: "https://picsum.photos/seed/p2/800/600",
      result: "+10k abonnés"
    },
    {
      id: 3,
      client: "Sneakers Addict",
      category: "E-commerce Shopify",
      image: "https://picsum.photos/seed/p3/800/600",
      result: "x3 conversions"
    },
    {
      id: 4,
      client: "Avocats Associés",
      category: "Site Vitrine & SEO",
      image: "https://picsum.photos/seed/p4/800/600",
      result: "Top 1 Google"
    },
    {
      id: 5,
      client: "Fitness Park Lyon",
      category: "Campagne Publicitaire",
      image: "https://picsum.photos/seed/p5/800/600",
      result: "ROI de 500%"
    },
    {
      id: 6,
      client: "Startup Immo",
      category: "App Web",
      image: "https://picsum.photos/seed/p6/800/600",
      result: "Lancement réussi"
    }
  ];

  return (
    <div className="py-20 container mx-auto px-4 md:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Nos Réalisations</h1>
        <p className="text-xl text-gray-600">Des résultats concrets pour des clients ambitieux.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="group relative overflow-hidden rounded-2xl cursor-pointer">
            <img 
              src={project.image} 
              alt={project.client} 
              className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
              <span className="text-brand-400 font-bold text-sm uppercase tracking-wider mb-2">{project.category}</span>
              <h3 className="text-white text-2xl font-bold mb-2">{project.client}</h3>
              <p className="text-gray-300 mb-4">{project.result}</p>
              <div className="flex items-center text-white font-semibold gap-2">
                Voir l'étude de cas <ArrowUpRight size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;