import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { 
  removeFromCart, 
  updateQuantity, 
  clearCart, 
  setCartOpen 
} from '../store/slices/cartSlice';
import { addNotification } from '../store/slices/uiSlice';

const CartSidebar: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, totalItems, totalPrice, isOpen } = useSelector((state: RootState) => state.cart);

  const handleRemoveItem = (productId: number) => {
    dispatch(removeFromCart(productId));
    dispatch(addNotification({
      message: 'Item removed from cart',
      type: 'info'
    }));
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    dispatch(updateQuantity({ productId, quantity }));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    dispatch(addNotification({
      message: 'Cart cleared',
      type: 'info'
    }));
  };

  const handleCheckout = () => {
    dispatch(addNotification({
      message: 'Checkout functionality coming soon!',
      type: 'info'
    }));
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={() => dispatch(setCartOpen(false))}
      />
      
      {/* Cart Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">
            Shopping Cart ({totalItems})
          </h2>
          <button
            onClick={() => dispatch(setCartOpen(false))}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🛒</div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">Your cart is empty</h3>
              <p className="text-gray-600 mb-6">Add some products to get started!</p>
              <button
                onClick={() => dispatch(setCartOpen(false))}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg">
                  {/* Product Image */}
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                    {item.product.image}
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-800 text-sm line-clamp-2">
                      {item.product.name}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">{item.product.brand}</p>
                    <p className="text-sm font-semibold text-green-600 mt-1">
                      {item.product.price}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center mt-3 space-x-2">
                      <button
                        onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
                      >
                        +
                      </button>
                      <button
                        onClick={() => handleRemoveItem(item.product.id)}
                        className="ml-2 text-red-500 hover:text-red-700 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 p-6 space-y-4">
            {/* Total */}
            <div className="flex justify-between items-center text-lg font-semibold">
              <span>Total:</span>
              <span className="text-green-600">${totalPrice.toFixed(2)}</span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleCheckout}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md font-medium transition-colors"
              >
                Proceed to Checkout
              </button>
              <button
                onClick={() => dispatch(setCartOpen(false))}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-md font-medium transition-colors"
              >
                Continue Shopping
              </button>
              <button
                onClick={handleClearCart}
                className="w-full text-red-600 hover:text-red-700 py-2 px-4 text-sm font-medium"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;

