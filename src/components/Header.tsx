import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { RootState, AppDispatch } from '../store/store';
import { toggleCart } from '../store/slices/cartSlice';
import { toggleMobileMenu } from '../store/slices/uiSlice';
import SearchBar from './SearchBar';

const Header: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { totalItems } = useSelector((state: RootState) => state.cart);

  const handleCartClick = () => {
    dispatch(toggleCart());
  };

  const handleMobileMenuClick = () => {
    dispatch(toggleMobileMenu());
  };

  return (
    <header className="bg-white shadow-sm">
      {/* Top Bar - Hidden on mobile */}
      <div className="bg-gray-100 text-sm py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex space-x-4">
            <a href="#" className="text-gray-700 hover:text-blue-600">Help Center</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Get the App</a>
          </div>
          <div className="flex space-x-4">
            <div className="bg-blue-600 text-white px-3 py-1 rounded text-xs">
              FREE Trial Available! Unlock Free Shipping
            </div>
            <div className="bg-green-600 text-white px-3 py-1 rounded text-xs">
              Earn 3% Back* & Save on Plus
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={handleMobileMenuClick}
            className="lg:hidden text-gray-700 hover:text-blue-600 mr-4"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-xl md:text-2xl font-bold text-green-600">
              WebstaurantStore
            </Link>
          </div>

          {/* Search Bar - Hidden on small mobile */}
          <div className="hidden sm:block flex-1">
            <SearchBar />
          </div>

          {/* Account & Cart */}
          <div className="flex items-center space-x-2 md:space-x-6">
            <button className="hidden md:flex items-center text-gray-700 hover:text-blue-600">
              <span>Sign In</span>
              <span className="ml-1">Account</span>
            </button>
            <a href="#" className="hidden md:block text-gray-700 hover:text-blue-600">
              Returns & Orders
            </a>
            <button 
              onClick={handleCartClick}
              className="relative hover:text-blue-600 p-2"
            >
              <span className="text-2xl">🛒</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="sm:hidden mt-4">
          <SearchBar />
        </div>
      </div>

      {/* Navigation Menu - Hidden on mobile */}
      <nav className="bg-gray-800 text-white hidden lg:block">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-8 py-3">
            <Link to="/products?category=Restaurant Equipment" className="hover:text-blue-300 whitespace-nowrap">Restaurant Equipment</Link>
            <Link to="/products?category=Refrigeration" className="hover:text-blue-300">Refrigeration</Link>
            <Link to="/products?category=Smallwares" className="hover:text-blue-300">Smallwares</Link>
            <Link to="/products?category=Food & Beverage" className="hover:text-blue-300 whitespace-nowrap">Food & Beverage</Link>
            <Link to="/products?category=Tabletop" className="hover:text-blue-300">Tabletop</Link>
            <Link to="/products?category=Disposables" className="hover:text-blue-300">Disposables</Link>
            <Link to="/products?category=Furniture" className="hover:text-blue-300">Furniture</Link>
            <Link to="/products?category=Storage & Transport" className="hover:text-blue-300 whitespace-nowrap">Storage & Transport</Link>
            <button className="hover:text-blue-300">More</button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

