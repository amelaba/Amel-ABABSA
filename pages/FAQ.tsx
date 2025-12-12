import React from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const faqs = [
    { q: "Quels sont vos délais de création pour un site web ?", a: "Pour un site vitrine standard, comptez entre 2 et 4 semaines. Pour un e-commerce complexe, cela peut varier de 1 à 3 mois selon les fonctionnalités." },
    { q: "Proposez-vous des facilités de paiement ?", a: "Oui, nous proposons généralement un acompte de 30% à la commande, puis un échelonnement selon l'avancement du projet." },
    { q: "Assurez-vous le support technique après la livraison ?", a: "Absolument. Tous nos projets incluent 1 mois de support gratuit. Nous proposons ensuite des forfaits de maintenance mensuels." },
    { q: "Pouvez-vous gérer mes réseaux sociaux totalement ?", a: "Oui, notre service de Community Management est 'clé en main'. Nous créons les visuels, rédigeons les textes, postons et répondons aux commentaires." }
  ];

  return (
    <div className="py-20 container mx-auto px-4 md:px-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-10 text-center">Questions Fréquentes</h1>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
            <button 
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex justify-between items-center p-6 bg-white hover:bg-gray-50 text-left"
            >
              <span className="font-bold text-lg text-gray-800">{faq.q}</span>
              {openIndex === idx ? <Minus className="text-brand-600" /> : <Plus className="text-gray-400" />}
            </button>
            {openIndex === idx && (
              <div className="p-6 pt-0 bg-white text-gray-600 leading-relaxed border-t border-gray-100">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;