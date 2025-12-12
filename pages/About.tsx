import React from 'react';
import { Target, Heart, Eye } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="py-20 flex flex-col gap-24">
      {/* Header */}
      <section className="container mx-auto px-4 md:px-8 text-center max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900">À Propos de Vision 360</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Fondée en 2018, Vision 360 est née d'une ambition simple : rendre le marketing digital accessible, transparent et performant pour toutes les entreprises.
        </p>
      </section>

      {/* Mission Vision Values */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-brand-600">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Notre Mission</h3>
              <p className="text-gray-600">Accompagner les marques ambitieuses dans leur transformation numérique avec des solutions concrètes.</p>
            </div>
            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-brand-600">
                <Eye size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Notre Vision</h3>
              <p className="text-gray-600">Devenir la référence européenne en matière d'innovation marketing et d'expérience client digitale.</p>
            </div>
            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-brand-600">
                <Heart size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Nos Valeurs</h3>
              <p className="text-gray-600">Transparence, Créativité, Excellence et Engagement total envers la réussite de nos clients.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Clients Satisfaits", value: "+100" },
            { label: "Années d'Expérience", value: "6" },
            { label: "Projets Livrés", value: "250+" },
            { label: "Experts", value: "15" }
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 border border-gray-100 rounded-xl shadow-sm">
              <div className="text-4xl md:text-5xl font-extrabold text-brand-600 mb-2">{stat.value}</div>
              <div className="text-gray-500 font-medium uppercase text-sm tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="container mx-auto px-4 md:px-8 mb-20">
        <h2 className="text-3xl font-bold text-center mb-16">Rencontrez l'équipe</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: "Julie Dupont", role: "CEO & Fondatrice", img: "https://picsum.photos/seed/team1/300/300" },
            { name: "Marc Leblanc", role: "Directeur Marketing", img: "https://picsum.photos/seed/team2/300/300" },
            { name: "Sarah Cohen", role: "Lead Developer", img: "https://picsum.photos/seed/team3/300/300" },
            { name: "Alexandre Martin", role: "Directeur Artistique", img: "https://picsum.photos/seed/team4/300/300" }
          ].map((member, i) => (
            <div key={i} className="group text-center">
              <div className="relative overflow-hidden rounded-2xl mb-6 shadow-lg mx-auto w-full aspect-square">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="text-xl font-bold">{member.name}</h3>
              <p className="text-brand-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;