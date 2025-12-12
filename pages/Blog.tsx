import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const posts = [
    {
      id: 1,
      title: "Les tendances Marketing Digital en 2025",
      excerpt: "L'intelligence artificielle, la vidéo courte et le commerce social redéfinissent les règles du jeu.",
      date: "12 Oct 2024",
      author: "Julie Dupont",
      image: "https://picsum.photos/seed/blog1/800/400"
    },
    {
      id: 2,
      title: "Comment optimiser son SEO local ?",
      excerpt: "Guide complet pour attirer plus de clients dans votre zone géographique grâce à Google Business Profile.",
      date: "05 Oct 2024",
      author: "Marc Leblanc",
      image: "https://picsum.photos/seed/blog2/800/400"
    },
    {
      id: 3,
      title: "TikTok pour les entreprises B2B",
      excerpt: "Pourquoi vous ne devriez pas négliger cette plateforme même si vous vendez à des professionnels.",
      date: "28 Sep 2024",
      author: "Sarah Cohen",
      image: "https://picsum.photos/seed/blog3/800/400"
    }
  ];

  return (
    <div className="py-20 container mx-auto px-4 md:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Le Blog Vision</h1>
        <p className="text-xl text-gray-600">Actualités, astuces et analyses pour booster votre business.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow flex flex-col">
            <div className="h-48 overflow-hidden">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 leading-tight">{post.title}</h3>
              <p className="text-gray-600 text-sm mb-6 flex-1">{post.excerpt}</p>
              <button className="text-brand-600 font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                Lire l'article <ArrowRight size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Newsletter Block in Blog */}
      <div className="mt-20 bg-gray-900 rounded-3xl p-12 text-center text-white">
        <h3 className="text-2xl font-bold mb-4">Ne manquez aucun article</h3>
        <p className="text-gray-400 mb-8">Rejoignez 5000+ marketeurs qui reçoivent notre veille hebdomadaire.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-lg mx-auto">
          <input type="email" placeholder="Votre adresse email" className="w-full px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500" />
          <button className="bg-brand-600 text-white px-8 py-3 rounded-full font-bold hover:bg-brand-500 transition-colors">S'inscrire</button>
        </div>
      </div>
    </div>
  );
};

export default Blog;