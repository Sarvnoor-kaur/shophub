import React from 'react';
import { useAppContext } from '../context/AppContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useAppContext();

  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-md">
      <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded" />
      
      <div className="flex-1">
        <h3 className="font-semibold text-lg text-slate-900">{item.title}</h3>
        <p className="text-gray-600 text-sm">{item.category}</p>
        <p className="text-slate-900 font-bold mt-1">${item.price}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
        >
          -
        </button>
        <span className="font-semibold w-8 text-center">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
        >
          +
        </button>
      </div>

      <div className="text-right">
        <p className="font-bold text-lg text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-slate-600 hover:text-slate-900 text-sm mt-2"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
