import React, { useState } from 'react';

const Quote: React.FC = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="py-20 container mx-auto px-4 md:px-8 max-w-3xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold mb-4">Demander un Devis</h1>
        <p className="text-gray-600">Parlez-nous de votre projet, nous nous occupons du reste.</p>
      </div>

      <div className="bg-white shadow-xl rounded-3xl p-8 md:p-12 border border-gray-100">
        <div className="mb-8 flex items-center justify-between px-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`flex items-center ${s < 3 ? 'w-full' : ''}`}>
               <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-colors ${step >= s ? 'bg-brand-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                 {s}
               </div>
               {s < 3 && <div className={`h-1 w-full mx-2 rounded ${step > s ? 'bg-brand-600' : 'bg-gray-200'}`}></div>}
            </div>
          ))}
        </div>

        <form>
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-800">Quel service recherchez-vous ?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['Site Web', 'Marketing Digital', 'Branding / Logo', 'Vidéo / Photo', 'Application Mobile', 'Autre'].map((opt) => (
                  <label key={opt} className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:border-brand-500 hover:bg-brand-50 transition-colors">
                    <input type="checkbox" className="w-5 h-5 text-brand-600 rounded focus:ring-brand-500" />
                    <span className="font-medium">{opt}</span>
                  </label>
                ))}
              </div>
              <div className="pt-6">
                <button type="button" onClick={() => setStep(2)} className="w-full bg-brand-600 text-white py-3 rounded-lg font-bold hover:bg-brand-700">Continuer</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-800">Détails du projet</h2>
              <div>
                <label className="block font-semibold mb-2">Budget estimé</label>
                <select className="w-full p-3 border border-gray-200 rounded-lg">
                  <option>Moins de 1 000€</option>
                  <option>1 000€ - 5 000€</option>
                  <option>5 000€ - 10 000€</option>
                  <option>Plus de 10 000€</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-2">Objectif principal</label>
                <textarea className="w-full p-3 border border-gray-200 rounded-lg h-32" placeholder="Décrivez vos attentes..."></textarea>
              </div>
               <div className="flex gap-4 pt-6">
                <button type="button" onClick={() => setStep(1)} className="w-1/3 bg-gray-200 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-300">Retour</button>
                <button type="button" onClick={() => setStep(3)} className="w-2/3 bg-brand-600 text-white py-3 rounded-lg font-bold hover:bg-brand-700">Continuer</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-800">Vos Coordonnées</h2>
              <div className="grid grid-cols-2 gap-4">
                 <input type="text" placeholder="Nom" className="w-full p-3 border border-gray-200 rounded-lg" />
                 <input type="text" placeholder="Entreprise" className="w-full p-3 border border-gray-200 rounded-lg" />
              </div>
              <input type="email" placeholder="Email" className="w-full p-3 border border-gray-200 rounded-lg" />
              <input type="tel" placeholder="Téléphone" className="w-full p-3 border border-gray-200 rounded-lg" />
              
              <div className="flex gap-4 pt-6">
                <button type="button" onClick={() => setStep(2)} className="w-1/3 bg-gray-200 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-300">Retour</button>
                <button type="button" className="w-2/3 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700">Envoyer la demande</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Quote;