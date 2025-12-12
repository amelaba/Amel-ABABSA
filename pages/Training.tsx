import React from 'react';
import { BookOpen, Clock, Users, Award } from 'lucide-react';

const Training: React.FC = () => {
  const courses = [
    {
      title: "Masterclass Marketing Digital",
      desc: "Devenez un expert en stratégie digitale en 4 semaines.",
      price: "499€",
      duration: "20h",
      level: "Débutant à Intermédiaire",
      image: "https://picsum.photos/seed/course1/600/400"
    },
    {
      title: "Montage Vidéo pour les Réseaux",
      desc: "Créez des Reels et TikToks viraux avec CapCut et Premiere Pro.",
      price: "299€",
      duration: "10h",
      level: "Tous niveaux",
      image: "https://picsum.photos/seed/course2/600/400"
    },
    {
      title: "Créer son site Web de A à Z",
      desc: "Apprenez WordPress et les bases du code pour lancer votre site.",
      price: "399€",
      duration: "15h",
      level: "Débutant",
      image: "https://picsum.photos/seed/course3/600/400"
    }
  ];

  return (
    <div className="py-20 container mx-auto px-4 md:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Nos Formations</h1>
        <p className="text-xl text-gray-600">Montez en compétences avec nos experts terrain.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {courses.map((course, idx) => (
          <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col">
            <div className="h-56 overflow-hidden relative">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-bold text-brand-600 shadow-sm">
                {course.price}
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold mb-3">{course.title}</h3>
              <p className="text-gray-600 mb-6 flex-1">{course.desc}</p>
              
              <div className="space-y-3 mb-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-brand-500" /> {course.duration} de contenu
                </div>
                <div className="flex items-center gap-2">
                  <Award size={16} className="text-brand-500" /> Certification incluse
                </div>
                 <div className="flex items-center gap-2">
                  <Users size={16} className="text-brand-500" /> {course.level}
                </div>
              </div>

              <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-brand-600 transition-colors">
                S'inscrire
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Training;