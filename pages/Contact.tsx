import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="py-20 container mx-auto px-4 md:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div>
          <h1 className="text-4xl font-extrabold mb-6">Parlons de votre projet</h1>
          <p className="text-xl text-gray-600 mb-12">
            Notre équipe est à votre disposition pour répondre à toutes vos questions et vous accompagner.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-brand-50 p-3 rounded-lg text-brand-600">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Nos bureaux</h3>
                <p className="text-gray-600">123 Avenue des Champs-Élysées<br />75008 Paris, France</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-brand-50 p-3 rounded-lg text-brand-600">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Téléphone</h3>
                <p className="text-gray-600">+33 1 23 45 67 89<br /><span className="text-sm text-gray-500">Du Lundi au Vendredi, 9h - 18h</span></p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-brand-50 p-3 rounded-lg text-brand-600">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Email</h3>
                <p className="text-gray-600">contact@vision360.fr</p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="mt-12 h-64 bg-gray-200 rounded-2xl overflow-hidden relative">
             <div className="w-full h-full bg-slate-300 flex items-center justify-center text-slate-500">
                Google Maps Integration
             </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
          <h2 className="text-2xl font-bold mb-8">Envoyez-nous un message</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Prénom</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="Jean" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nom</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="Dupont" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <input type="email" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="jean.dupont@email.com" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Sujet</label>
              <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white">
                <option>Je veux un devis</option>
                <option>Question sur une formation</option>
                <option>Partenariat</option>
                <option>Autre</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
              <textarea rows={5} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="Racontez-nous votre projet..."></textarea>
            </div>
            <button type="button" className="w-full bg-brand-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-brand-700 transition-colors">
              Envoyer le message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;