import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { addToCart } from '../store/slices/cartSlice';
import { addNotification } from '../store/slices/uiSlice';
import { setCurrentProduct } from '../store/slices/productsSlice';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { items, currentProduct } = useSelector((state: RootState) => state.products);
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState<'description' | 'specifications' | 'reviews'>('description');

  useEffect(() => {
    if (id) {
      const product = items.find(p => p.id === parseInt(id));
      if (product) {
        dispatch(setCurrentProduct(product));
      } else {
        navigate('/products');
      }
    }
  }, [id, items, dispatch, navigate]);

  const handleAddToCart = () => {
    if (currentProduct) {
      dispatch(addToCart({ product: currentProduct, quantity }));
      dispatch(addNotification({
        message: `${quantity} x ${currentProduct.name} added to cart`,
        type: 'success'
      }));
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ⭐
      </span>
    ));
  };

  if (!currentProduct) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <button onClick={() => navigate('/')} className="hover:text-blue-600">
                Home
              </button>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <button onClick={() => navigate('/products')} className="hover:text-blue-600">
                Products
              </button>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <button 
                onClick={() => navigate(`/products?category=${currentProduct.category}`)} 
                className="hover:text-blue-600"
              >
                {currentProduct.category}
              </button>
            </li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-800 font-medium truncate max-w-xs">
              {currentProduct.name}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-8 mb-4">
              <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center text-8xl">
                {currentProduct.image}
              </div>
            </div>
            
            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm p-4 cursor-pointer hover:shadow-md transition-shadow">
                  <div className="w-full h-16 bg-gray-100 rounded flex items-center justify-center text-2xl">
                    {currentProduct.image}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-8">
              {/* Brand */}
              <p className="text-blue-600 font-medium mb-2">{currentProduct.brand}</p>
              
              {/* Product Name */}
              <h1 className="text-3xl font-bold text-gray-800 mb-4">
                {currentProduct.name}
              </h1>

              {/* Rating and Reviews */}
              <div className="flex items-center mb-6">
                <div className="flex mr-3">
                  {renderStars(currentProduct.rating)}
                </div>
                <span className="text-gray-600">
                  ({currentProduct.reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline space-x-3">
                  <span className="text-3xl font-bold text-green-600">
                    {currentProduct.price}
                  </span>
                  {currentProduct.originalPrice && (
                    <span className="text-xl text-gray-400 line-through">
                      {currentProduct.originalPrice}
                    </span>
                  )}
                </div>
              </div>

              {/* SKU */}
              <p className="text-gray-600 mb-4">
                <span className="font-medium">SKU:</span> {currentProduct.sku}
              </p>

              {/* Stock Status */}
              <div className="mb-6">
                {currentProduct.inStock ? (
                  <div className="flex items-center text-green-600">
                    <span className="text-xl mr-2">✓</span>
                    <span className="font-medium">In Stock</span>
                  </div>
                ) : (
                  <div className="flex items-center text-red-600">
                    <span className="text-xl mr-2">✗</span>
                    <span className="font-medium">Out of Stock</span>
                  </div>
                )}
              </div>

              {/* Quantity and Add to Cart */}
              <div className="flex items-center space-x-4 mb-8">
                <div className="flex items-center">
                  <label className="block text-sm font-medium text-gray-700 mr-3">
                    Quantity:
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 hover:bg-gray-100"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 px-3 py-2 text-center border-0 focus:outline-none"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={!currentProduct.inStock}
                  className={`flex-1 py-3 px-6 rounded-md font-medium transition-colors ${
                    currentProduct.inStock
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {currentProduct.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>

              {/* Quick Actions */}
              <div className="flex space-x-4">
                <button className="flex-1 py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                  Add to Wishlist
                </button>
                <button className="flex-1 py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                  Compare
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-12">
          <div className="bg-white rounded-lg shadow-md">
            {/* Tab Headers */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-8">
                {[
                  { key: 'description', label: 'Description' },
                  { key: 'specifications', label: 'Specifications' },
                  { key: 'reviews', label: 'Reviews' }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setSelectedTab(tab.key as any)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      selectedTab === tab.key
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-8">
              {selectedTab === 'description' && (
                <div>
                  <h3 className="text-xl font-semibold mb-4">Product Description</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {currentProduct.description}
                  </p>
                </div>
              )}

              {selectedTab === 'specifications' && (
                <div>
                  <h3 className="text-xl font-semibold mb-4">Specifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(currentProduct.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                        <span className="font-medium text-gray-700">{key}:</span>
                        <span className="text-gray-600">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedTab === 'reviews' && (
                <div>
                  <h3 className="text-xl font-semibold mb-4">Customer Reviews</h3>
                  <div className="text-center py-8 text-gray-500">
                    <div className="text-4xl mb-4">📝</div>
                    <p>No reviews yet. Be the first to review this product!</p>
                    <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md">
                      Write a Review
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

