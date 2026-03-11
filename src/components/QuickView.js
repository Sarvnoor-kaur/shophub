import React from 'react';
import { Link } from 'react-router-dom';
import RatingStars from './RatingStars';
import { useAppContext } from '../context/AppContext';

const QuickView = ({ product, onClose }) => {
  const { addToCart, addToWishlist, isInWishlist } = useAppContext();

  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-gray-200 p-4 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Quick View</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 p-8">
          <div>
            <img src={product.image} alt={product.title} className="w-full rounded-2xl shadow-lg" />
          </div>

          <div>
            <span className="text-sm text-purple-600 font-bold uppercase tracking-wider">{product.category}</span>
            <h3 className="text-3xl font-bold mt-2 mb-4">{product.title}</h3>
            
            <div className="flex items-center mb-4">
              <RatingStars rating={product.rating} />
              <span className="ml-2 text-gray-600">({product.rating})</span>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-xl text-gray-400 line-through">${(product.price * 1.3).toFixed(2)}</span>
              </div>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                Save 23%
              </span>
            </div>

            <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

            <div className="flex gap-3 mb-6">
              <button
                onClick={() => {
                  addToCart(product);
                  onClose();
                }}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold hover:shadow-lg hover:scale-105 transition-all"
              >
                Add to Cart
              </button>
              <button
                onClick={() => addToWishlist(product)}
                className={`px-6 py-4 rounded-xl border-2 transition-all ${
                  isInWishlist(product.id)
                    ? 'border-red-500 bg-red-500 text-white'
                    : 'border-gray-300 hover:border-red-500'
                }`}
              >
                <svg className="w-6 h-6" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="block text-center text-purple-600 hover:text-purple-700 font-semibold"
            >
              View Full Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickView;
