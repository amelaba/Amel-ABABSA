import React from 'react';

const Legal: React.FC = () => {
  return (
    <div className="py-20 container mx-auto px-4 md:px-8 max-w-4xl text-gray-600">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Mentions Légales</h1>
      
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">1. Éditeur du site</h2>
          <p>
            Le site Agence Vision 360 est édité par la société Vision 360 SAS, au capital de 10 000 euros.<br/>
            Siège social : 123 Avenue des Champs-Élysées, 75008 Paris.<br/>
            RCS Paris B 123 456 789.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">2. Hébergement</h2>
          <p>
            Le site est hébergé par Vercel Inc.<br/>
            340 S Lemon Ave #4133 Walnut, CA 91789, USA.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">3. Propriété intellectuelle</h2>
          <p>
            L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">4. Politique de Cookies</h2>
          <p>
            Nous utilisons des cookies pour améliorer votre expérience utilisateur. En naviguant sur ce site, vous acceptez notre politique de confidentialité.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Legal;