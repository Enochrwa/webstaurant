import React from 'react';

const BestSellingProducts: React.FC = () => {
  const products = [
    {
      id: 1,
      name: 'Choice Clear PET Customizable Plastic Cold Cup - 16 oz.',
      price: '$54.99/Case',
      rating: 5,
      image: '🥤',
      color: 'bg-purple-100'
    },
    {
      id: 2,
      name: 'Noble Products Powder-Free Disposable Vinyl Gloves',
      price: '$25.99/Case',
      rating: 5,
      image: '🧤',
      color: 'bg-green-100'
    },
    {
      id: 3,
      name: 'EcoChoice 9" x 9" x 3" Compostable Take-Out Box',
      price: '$51.49/Case',
      rating: 5,
      image: '📦',
      color: 'bg-blue-100'
    },
    {
      id: 4,
      name: 'Lotus Biscoff Creamy Cookie Butter Spread Pail',
      price: '$104.49/Case',
      rating: 5,
      image: '🍯',
      color: 'bg-yellow-100'
    },
    {
      id: 5,
      name: 'HERSHEY\'S 25 lb. Milk Chocolate 1M Baking Chips',
      price: '$114.49/Case',
      rating: 5,
      image: '🍫',
      color: 'bg-orange-100'
    },
    {
      id: 6,
      name: 'Oatly Barista Edition Oat Milk 32 fl. oz.',
      price: '$39.99/Case',
      rating: 5,
      image: '🥛',
      color: 'bg-cyan-100'
    },
    {
      id: 7,
      name: 'Lavex Li\'l Herc 55-60 Gallon Trash Bag',
      price: '$28.99/Case',
      rating: 5,
      image: '🗑️',
      color: 'bg-gray-100'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ⭐
      </span>
    ));
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Best Selling Products
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4"
            >
              <div className={`${product.color} w-full h-32 rounded-lg mb-4 flex items-center justify-center text-4xl`}>
                {product.image}
              </div>
              
              <div className="flex mb-2 justify-center">
                {renderStars(product.rating)}
              </div>
              
              <h3 className="font-semibold text-sm mb-3 text-gray-800 line-clamp-2 h-10">
                {product.name}
              </h3>
              
              <p className="text-green-600 font-bold text-center mb-3">
                {product.price}
              </p>
              
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded text-sm font-medium transition-colors">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <button className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-3 rounded-lg font-medium">
            View All Best Sellers
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestSellingProducts;

