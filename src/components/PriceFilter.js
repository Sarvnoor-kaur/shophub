import React from 'react';

const PriceFilter = ({ priceRange, setPriceRange, maxPrice }) => {
  return (
    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-gray-100">
      <h3 className="font-bold text-lg mb-4 text-primary-600">Price Range</h3>
      <div className="space-y-4">
        <input
          type="range"
          min="0"
          max={maxPrice}
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
        />
        <div className="flex justify-between text-sm font-semibold">
          <span className="text-gray-600">$0</span>
          <span className="text-primary-600 text-lg font-black">
            ${priceRange}
          </span>
          <span className="text-gray-600">${maxPrice}</span>
        </div>
      </div>
    </div>
  );
};

export default PriceFilter;
