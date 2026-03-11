import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-gray-200 border-t-slate-900 rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
