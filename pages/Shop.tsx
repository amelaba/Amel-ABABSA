import React from 'react';
import { ShoppingBag, Download } from 'lucide-react';

const Shop: React.FC = () => {
  const products = [
    { title: "Pack Presets Lightroom", price: "29€", type: "Digital", img: "https://picsum.photos/seed/shop1/400/400" },
    { title: "Ebook: Stratégie Instagram", price: "19€", type: "Ebook", img: "https://picsum.photos/seed/shop2/400/400" },
    { title: "Templates Notion Agence", price: "39€", type: "Template", img: "https://picsum.photos/seed/shop3/400/400" },
    { title: "Pack Icônes 3D", price: "25€", type: "Asset", img: "https://picsum.photos/seed/shop4/400/400" },
  ];

  return (
    <div className="py-20 container mx-auto px-4 md:px-8">
      <div className="flex justify-between items-end mb-12">
        <div>
           <h1 className="text-4xl font-extrabold mb-2">Boutique</h1>
           <p className="text-gray-600">Ressources digitales pour créateurs et entrepreneurs.</p>
        </div>
        <div className="bg-gray-100 p-3 rounded-full relative cursor-pointer hover:bg-gray-200">
          <ShoppingBag size={24} />
          <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">0</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, idx) => (
          <div key={idx} className="group">
            <div className="bg-gray-100 rounded-2xl mb-4 overflow-hidden relative aspect-square">
              <img src={product.img} className="w-full h-full object-cover" alt={product.title} />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <button className="bg-white text-black px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform">
                   Ajouter au panier
                 </button>
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs text-gray-500 uppercase tracking-wide">{product.type}</span>
                <h3 className="font-bold text-lg">{product.title}</h3>
              </div>
              <span className="font-bold text-brand-600">{product.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;