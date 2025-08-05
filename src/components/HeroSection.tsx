import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section className="bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Main Hero Banner */}
        <div className="bg-blue-600 text-white rounded-lg overflow-hidden mb-6">
          <div className="flex items-center justify-between p-8">
            <div className="flex-1">
              <div className="flex items-center mb-4">
                <div className="bg-white text-blue-600 px-3 py-1 rounded font-bold mr-4">
                  DART
                </div>
                <span className="text-sm">Multiple cup sizes fit in one lid</span>
              </div>
              <h2 className="text-4xl font-bold mb-2">Cafe & Bakery</h2>
              <h2 className="text-4xl font-bold mb-4">Supplies</h2>
              <p className="text-xl mb-6">Crave. Grab. Go.</p>
              <div className="flex items-center space-x-4">
                <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded font-bold">
                  SHOP NOW
                </button>
                <div className="bg-blue-500 text-white px-4 py-2 rounded">
                  <span className="font-bold">plus</span>
                </div>
                <span className="text-sm">NO CODE NEEDED</span>
              </div>
            </div>
            <div className="flex-1 flex justify-end">
              <div className="relative">
                <div className="bg-red-500 text-white px-4 py-2 rounded-full absolute -top-4 -right-4 z-10">
                  <span className="text-2xl font-bold">15%</span>
                  <span className="block text-sm">OFF</span>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-lg">
                  <div className="flex space-x-2">
                    <div className="w-16 h-20 bg-gray-200 rounded"></div>
                    <div className="w-16 h-20 bg-pink-200 rounded"></div>
                    <div className="w-16 h-20 bg-orange-200 rounded"></div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="w-12 h-12 bg-gray-300 rounded"></div>
                    <div className="w-12 h-12 bg-gray-300 rounded"></div>
                    <div className="w-12 h-12 bg-gray-300 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Labor Day Essentials Banner */}
        <div className="bg-blue-800 text-white rounded-lg overflow-hidden mb-6">
          <div className="flex items-center justify-between p-6">
            <div className="flex items-center">
              <div className="mr-6">
                <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
                  🍳
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">STOCK UP ON</h3>
                <h3 className="text-2xl font-bold mb-2">Labor Day</h3>
                <h3 className="text-2xl font-bold">Essentials</h3>
              </div>
            </div>
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded font-bold">
              SHOP NOW
            </button>
          </div>
        </div>

        {/* Product Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="w-full h-32 bg-gray-200 rounded mb-4 flex items-center justify-center">
              🇺🇸
            </div>
            <div className="flex text-yellow-400 mb-2 justify-center">
              ⭐⭐⭐⭐⭐
            </div>
            <h4 className="font-semibold text-sm mb-2">Choice 2 1/2" American Flag Food Pick - 100/Bag</h4>
            <p className="text-green-600 font-bold">$3.29/Bag</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="w-full h-32 bg-gray-200 rounded mb-4 flex items-center justify-center">
              📦
            </div>
            <div className="flex text-yellow-400 mb-2 justify-center">
              ⭐⭐⭐⭐⭐
            </div>
            <h4 className="font-semibold text-sm mb-2">Carnival King 3 1/2" x 1 1/2" x 9" Unprinted Foil Hot Dog Bag</h4>
            <p className="text-green-600 font-bold">$65.99/Case</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="w-full h-32 bg-gray-200 rounded mb-4 flex items-center justify-center">
              🍅
            </div>
            <div className="flex text-yellow-400 mb-2 justify-center">
              ⭐⭐⭐⭐⭐
            </div>
            <h4 className="font-semibold text-sm mb-2">Heinz 7 lb. Fancy Grade Tomato Ketchup #10 Pour</h4>
            <p className="text-green-600 font-bold">$82.49/Case</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="w-full h-32 bg-gray-200 rounded mb-4 flex items-center justify-center">
              🔥
            </div>
            <div className="flex text-yellow-400 mb-2 justify-center">
              ⭐⭐⭐⭐⭐
            </div>
            <h4 className="font-semibold text-sm mb-2">Backyard Pro PL2030 30" Wood-Fire Pellet Grill</h4>
            <p className="text-green-600 font-bold">$349.00/Each</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="w-full h-32 bg-gray-200 rounded mb-4 flex items-center justify-center">
              🧁
            </div>
            <div className="flex text-yellow-400 mb-2 justify-center">
              ⭐⭐⭐⭐⭐
            </div>
            <h4 className="font-semibold text-sm mb-2">Yum Crumbs Peach Cobbler Crumb Topping 10 lb.</h4>
            <p className="text-green-600 font-bold">$64.99/Each</p>
          </div>
        </div>

        {/* Service Banners */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-800 text-white rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">🔧</div>
            <h3 className="font-bold mb-2">Scratch & Dent</h3>
            <p className="text-sm mb-4">Shop like-new items for less</p>
            <button className="bg-yellow-500 text-black px-4 py-2 rounded font-bold">
              Shop Outlet
            </button>
          </div>

          <div className="bg-purple-600 text-white rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="font-bold mb-2">Add Your Logo</h3>
            <h3 className="font-bold mb-2">Customizable Supplies</h3>
            <p className="text-sm mb-4">Add your logo and make it personal</p>
            <button className="bg-green-500 text-white px-4 py-2 rounded font-bold">
              Customizable Supplies
            </button>
          </div>

          <div className="bg-yellow-500 text-black rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">⏰</div>
            <h3 className="font-bold mb-2">Limited Time</h3>
            <h3 className="font-bold mb-2 text-3xl">Sales</h3>
            <p className="text-sm mb-4">Discover new sales daily</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded font-bold">
              Shop Sales
            </button>
          </div>

          <div className="bg-teal-600 text-white rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">💳</div>
            <h3 className="font-bold mb-2">✓ Rewards</h3>
            <p className="text-sm mb-4">Earn 3% back* per $1 spent at WebstaurantStore.com</p>
            <button className="bg-green-500 text-white px-4 py-2 rounded font-bold">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

