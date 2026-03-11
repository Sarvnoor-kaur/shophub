import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import RatingStars from './RatingStars';

const ProductCard = ({ product, onQuickView }) => {
  const { addToCart, addToWishlist, isInWishlist } = useAppContext();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    addToWishlist(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    if (onQuickView) onQuickView(product);
  };

  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 group border border-gray-100 hover:border-purple-200">
        <div className="relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              NEW
            </span>
          </div>
          <button
            onClick={handleWishlist}
            className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all transform hover:scale-110 ${
              isInWishlist(product.id) 
                ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/50' 
                : 'bg-white/90 text-gray-700 hover:bg-rose-500 hover:text-white'
            }`}
          >
            <svg className="w-5 h-5" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-4 gap-2">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary-600 text-white py-3 rounded-xl font-bold hover:bg-primary-700 transition-all transform hover:scale-105 shadow-xl"
            >
              Add to Cart
            </button>
            <button
              onClick={handleQuickView}
              className="bg-white/90 text-slate-900 p-3 rounded-xl hover:bg-white transition-all"
              title="Quick View"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-4">
          <span className="text-xs text-slate-600 font-semibold uppercase tracking-wide">{product.category}</span>
          <h3 className="text-lg font-semibold mt-2 mb-2 line-clamp-2 text-slate-900">{product.title}</h3>
          
          <div className="flex items-center mb-3">
            <RatingStars rating={product.rating} />
            <span className="ml-2 text-sm text-gray-600">({product.rating})</span>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div>
              <span className="text-2xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
              <p className="text-xs text-green-600 mt-1">Free Shipping</p>
            </div>
            <button
              onClick={handleAddToCart}
              className="bg-slate-900 text-white p-2 rounded-lg hover:bg-slate-800 transition"
              title="Add to Cart"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
