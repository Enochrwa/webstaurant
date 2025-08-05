import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { RootState, AppDispatch } from '../store/store';
import { setMobileMenuOpen } from '../store/slices/uiSlice';

const MobileMenu: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isMobileMenuOpen } = useSelector((state: RootState) => state.ui);

  const categories = [
    'Restaurant Equipment',
    'Refrigeration', 
    'Smallwares',
    'Food & Beverage',
    'Tabletop',
    'Disposables',
    'Furniture',
    'Storage & Transport'
  ];

  const handleLinkClick = () => {
    dispatch(setMobileMenuOpen(false));
  };

  if (!isMobileMenuOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
        onClick={() => dispatch(setMobileMenuOpen(false))}
      />
      
      {/* Mobile Menu */}
      <div className="fixed left-0 top-0 h-full w-80 bg-white shadow-xl z-50 lg:hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-green-600">WebstaurantStore</h2>
          <button
            onClick={() => dispatch(setMobileMenuOpen(false))}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Menu Items */}
        <div className="p-4 space-y-4">
          {/* Account Section */}
          <div className="pb-4 border-b border-gray-200">
            <button className="w-full text-left py-2 px-4 bg-blue-600 text-white rounded-md mb-2">
              Sign In / Account
            </button>
            <Link 
              to="#" 
              onClick={handleLinkClick}
              className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-md"
            >
              Returns & Orders
            </Link>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Categories</h3>
            <div className="space-y-1">
              {categories.map((category) => (
                <Link
                  key={category}
                  to={`/products?category=${category}`}
                  onClick={handleLinkClick}
                  className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-md"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="pt-4 border-t border-gray-200">
            <h3 className="font-semibold text-gray-800 mb-3">Quick Links</h3>
            <div className="space-y-1">
              <Link 
                to="#" 
                onClick={handleLinkClick}
                className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-md"
              >
                Help Center
              </Link>
              <Link 
                to="#" 
                onClick={handleLinkClick}
                className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-md"
              >
                Get the App
              </Link>
              <Link 
                to="#" 
                onClick={handleLinkClick}
                className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-md"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;

