import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '../types';
import { useCart } from '../contexts/CartContext';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity: number) => {
    updateQuantity(item.productId, newQuantity);
  };

  const handleRemove = () => {
    removeFromCart(item.productId);
  };

  return (
    <div className="flex items-center bg-white p-4 rounded-lg shadow-sm border">
      <img
        src={item.imageURL || 'https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg'}
        alt={item.name}
        className="w-20 h-20 object-cover rounded-md"
      />
      
      <div className="flex-1 ml-4">
        <h3 className="font-semibold text-gray-800">{item.name}</h3>
        <p className="text-green-600 font-medium">₹{item.pricePerKg}/kg</p>
      </div>

      <div className="flex items-center space-x-3">
        <div className="flex items-center border rounded-md">
          <button
            onClick={() => handleQuantityChange(item.qtyKg - 1)}
            className="p-2 hover:bg-gray-100 transition-colors"
            disabled={item.qtyKg <= 1}
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="px-4 py-2 border-x min-w-[60px] text-center">
            {item.qtyKg}kg
          </span>
          <button
            onClick={() => handleQuantityChange(item.qtyKg + 1)}
            className="p-2 hover:bg-gray-100 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="text-right min-w-[100px]">
          <div className="font-semibold text-gray-800">
            ₹{(item.pricePerKg * item.qtyKg).toFixed(2)}
          </div>
        </div>

        <button
          onClick={handleRemove}
          className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;