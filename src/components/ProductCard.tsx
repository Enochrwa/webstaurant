import React from 'react';
import { useDispatch } from 'react-redux';
import { Product } from '../store/slices/productsSlice';
import { addToCart } from '../store/slices/cartSlice';
import { addNotification } from '../store/slices/uiSlice';
import { AppDispatch } from '../store/store';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(addToCart({ product, quantity: 1 }));
    dispatch(addNotification({
      message: `${product.name} added to cart`,
      type: 'success'
    }));
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ⭐
      </span>
    ));
  };

  return (
    <div
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 cursor-pointer"
      onClick={onClick}
    >
      {/* Product Image */}
      <div className="w-full h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-6xl">
        {product.image}
      </div>

      {/* Product Rating */}
      <div className="flex items-center justify-center mb-2">
        <div className="flex mr-2">
          {renderStars(product.rating)}
        </div>
        <span className="text-sm text-gray-600">({product.reviewCount})</span>
      </div>

      {/* Product Name */}
      <h3 className="font-semibold text-sm mb-3 text-gray-800 line-clamp-2 h-10">
        {product.name}
      </h3>

      {/* Brand */}
      <p className="text-xs text-gray-500 mb-2">{product.brand}</p>

      {/* Price */}
      <div className="mb-4">
        <p className="text-green-600 font-bold text-lg">{product.price}</p>
        {product.originalPrice && (
          <p className="text-gray-400 line-through text-sm">{product.originalPrice}</p>
        )}
      </div>

      {/* Stock Status */}
      <div className="mb-4">
        {product.inStock ? (
          <span className="text-green-600 text-sm font-medium">✓ In Stock</span>
        ) : (
          <span className="text-red-600 text-sm font-medium">Out of Stock</span>
        )}
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={!product.inStock}
        className={`w-full py-2 px-4 rounded text-sm font-medium transition-colors ${
          product.inStock
            ? 'bg-blue-600 hover:bg-blue-700 text-white'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {product.inStock ? 'Add to Cart' : 'Out of Stock'}
      </button>
    </div>
  );
};

export default ProductCard;

