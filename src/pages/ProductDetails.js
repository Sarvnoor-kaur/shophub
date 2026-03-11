import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import RatingStars from '../components/RatingStars';
import Breadcrumb from '../components/Breadcrumb';

const ProductDetails = () => {
  const { id } = useParams();
  const { products, addToCart, addToWishlist, isInWishlist } = useAppContext();
  
  const product = products.find(p => p.id === parseInt(id));
  const relatedProducts = products
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  if (!product) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <div className="bg-white rounded-lg shadow-md p-12">
            <svg className="w-32 h-32 mx-auto text-gray-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-3xl font-bold mb-4">Product not found</h2>
            <p className="text-gray-600 mb-6">The product you're looking for doesn't exist</p>
            <Link to="/products" className="inline-block bg-slate-900 text-white px-8 py-3 rounded-lg hover:bg-slate-800 transition font-semibold">
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[
          { label: 'Products', link: '/products' },
          { label: product.category, link: `/products?category=${product.category}` },
          { label: product.title }
        ]} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 bg-white p-8 rounded-lg shadow-md">
        {/* Product Image */}
        <div>
          <img
            src={product.image}
            alt={product.title}
            className="w-full rounded-lg shadow-lg"
          />
        </div>

        {/* Product Info */}
        <div>
          <span className="text-sm text-slate-600 font-semibold uppercase tracking-wide">{product.category}</span>
          <h1 className="text-3xl font-bold mt-2 mb-4 text-slate-900">{product.title}</h1>
          
          <div className="flex items-center mb-4">
            <RatingStars rating={product.rating} />
            <span className="ml-2 text-gray-600">({product.rating} out of 5)</span>
          </div>

        <div className="mb-6">
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
            <span className="text-xl text-gray-400 line-through">${(product.price * 1.3).toFixed(2)}</span>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
              Save 23%
            </span>
          </div>
          <p className="text-green-600 text-sm mt-2 flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            In Stock - Free Shipping
          </p>
        </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 bg-slate-900 text-white px-8 py-3 rounded-lg hover:bg-slate-800 transition-all font-semibold"
              >
                Add to Cart
              </button>
              <button
                onClick={() => addToWishlist(product)}
                className={`px-6 py-3 rounded-lg border-2 transition-all ${
                  isInWishlist(product.id)
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-gray-300 hover:border-slate-900'
                }`}
              >
                <svg className="w-6 h-6" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <svg className="w-8 h-8 mx-auto text-slate-700 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                <p className="text-xs font-semibold text-gray-700">Free Shipping</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <svg className="w-8 h-8 mx-auto text-slate-700 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-xs font-semibold text-gray-700">Verified</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <svg className="w-8 h-8 mx-auto text-slate-700 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <p className="text-xs font-semibold text-gray-700">Easy Return</p>
              </div>
            </div>
          </div>
        </div>
      </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
