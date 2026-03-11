import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';

const Home = () => {
  const { products } = useAppContext();
  const navigate = useNavigate();

  const featuredProducts = products.slice(0, 4);
  const categories = [...new Set(products.map(p => p.category))];

  const handleCategoryClick = (category) => {
    navigate(`/products?category=${category}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djEwaC0xMFYzNGgxMHptMC0xMHYxMGgtMTBWMjRoMTB6bTAtMTB2MTBoLTEwVjE0aDEweiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-down">
              Premium Shopping Experience
            </h1>
            <p className="text-xl text-gray-300 mb-10 animate-fade-in-up max-w-2xl mx-auto">
              Discover curated products with exceptional quality and unbeatable prices
            </p>
            <div className="flex gap-4 justify-center animate-fade-in">
              <Link
                to="/products"
                className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
              >
                Shop Now
              </Link>
              <Link
                to="/products"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-slate-900 transition-all"
              >
                Explore
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3">Shop by Category</h2>
          <p className="text-gray-600">Browse our curated collections</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category}
              category={category}
              onClick={() => handleCategoryClick(category)}
            />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-3">Featured Products</h2>
            <p className="text-gray-600">Handpicked items just for you</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/products"
              className="inline-block bg-slate-900 text-white px-8 py-3 rounded-lg hover:bg-slate-800 transition font-semibold"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="relative bg-slate-800 text-white py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block bg-slate-700 text-white px-4 py-2 rounded-lg font-semibold text-sm mb-4">
            Limited Time Offer
          </div>
          <h2 className="text-4xl font-bold mb-4">Special Deals</h2>
          <p className="text-xl text-gray-300 mb-8">Save up to 50% on selected items</p>
          <Link
            to="/products"
            className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all inline-block"
          >
            View Deals
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
            <div className="text-4xl font-bold text-slate-900 mb-2">1000+</div>
            <div className="text-gray-600">Products</div>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
            <div className="text-4xl font-bold text-slate-900 mb-2">50K+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
            <div className="text-4xl font-bold text-slate-900 mb-2">24/7</div>
            <div className="text-gray-600">Support</div>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
            <div className="text-4xl font-bold text-slate-900 mb-2">100%</div>
            <div className="text-gray-600">Secure</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
