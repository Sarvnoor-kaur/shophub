import React from 'react';

const CategoryCard = ({ category, onClick }) => {
  const categoryImages = {
    Electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
    Fashion: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400',
    Home: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400',
    Sports: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400',
    Accessories: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=400',
  };

  return (
    <div
      onClick={onClick}
      className="relative rounded-xl overflow-hidden cursor-pointer group h-56 shadow-md hover:shadow-xl transition-shadow"
    >
      <img
        src={categoryImages[category] || categoryImages.Electronics}
        alt={category}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/80 transition flex items-end p-6">
        <div>
          <h3 className="text-white text-2xl font-bold mb-1">{category}</h3>
          <p className="text-white/80 text-sm">Explore Collection →</p>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;
