import React from 'react';

const TestimonialsPage: React.FC = () => {
  return (
    <div className="py-20 container mx-auto px-4 md:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold mb-4">Avis Clients</h1>
        <div className="flex justify-center gap-1 text-yellow-400 text-2xl mb-2">★★★★★</div>
        <p className="text-gray-600">Note moyenne de 4.9/5 sur Google et Facebook.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
           <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex gap-1 text-yellow-400 mb-4">{'★★★★★'}</div>
              <p className="text-gray-700 italic mb-6">"Service incroyable. L'équipe a su capter l'essence de notre marque immédiatement. Je recommande vivement."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">
                  {['A', 'B', 'C', 'D', 'E', 'F'][i-1]}
                </div>
                <div>
                  <h4 className="font-bold">Client {i}</h4>
                  <p className="text-sm text-gray-500">CEO, Company {i}</p>
                </div>
              </div>
           </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialsPage;