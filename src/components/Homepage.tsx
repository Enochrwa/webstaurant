import React from 'react';
import HeroSection from './HeroSection';
import FeaturedCategories from './FeaturedCategories';
import BestSellingProducts from './BestSellingProducts';

const Homepage: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <FeaturedCategories />
      <BestSellingProducts />
    </div>
  );
};

export default Homepage;

