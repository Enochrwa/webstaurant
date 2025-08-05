import React from 'react';

const FeaturedCategories: React.FC = () => {
  const categories = [
    { name: 'Restaurant Equipment', icon: '🍳', color: 'bg-red-100 border-red-300' },
    { name: 'Commercial Refrigeration', icon: '❄️', color: 'bg-blue-100 border-blue-300' },
    { name: 'Smallwares', icon: '🥄', color: 'bg-yellow-100 border-yellow-300' },
    { name: 'Storage & Transport', icon: '📦', color: 'bg-green-100 border-green-300' },
    { name: 'Dinnerware & Tabletop', icon: '🍽️', color: 'bg-purple-100 border-purple-300' },
    { name: 'Disposables', icon: '🥤', color: 'bg-orange-100 border-orange-300' },
    { name: 'Furniture', icon: '🪑', color: 'bg-gray-100 border-gray-300' },
    { name: 'Industrial Supplies', icon: '🔧', color: 'bg-indigo-100 border-indigo-300' },
    { name: 'Food & Beverage', icon: '🧁', color: 'bg-pink-100 border-pink-300' },
    { name: 'Janitorial Supplies', icon: '🧽', color: 'bg-teal-100 border-teal-300' },
    { name: 'Parts & Accessories', icon: '⚙️', color: 'bg-slate-100 border-slate-300' },
    { name: 'Event Furniture', icon: '☂️', color: 'bg-rose-100 border-rose-300' },
    { name: 'Coffee and Espresso', icon: '☕', color: 'bg-amber-100 border-amber-300' },
    { name: 'Cooking Utensils', icon: '🥄', color: 'bg-lime-100 border-lime-300' },
    { name: 'Plastic Cups and Lids', icon: '🥤', color: 'bg-cyan-100 border-cyan-300' },
    { name: 'Retail Shelving', icon: '📚', color: 'bg-violet-100 border-violet-300' },
    { name: 'Business Type', icon: '🏢', color: 'bg-emerald-100 border-emerald-300' },
    { name: 'New Items', icon: '✨', color: 'bg-fuchsia-100 border-fuchsia-300' },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Featured Categories
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <div
              key={index}
              className={`${category.color} border-2 rounded-lg p-6 text-center hover:shadow-lg transition-shadow cursor-pointer`}
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className="font-semibold text-sm text-gray-800">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;

