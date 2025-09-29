import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, AlertTriangle } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'cow': return 'bg-blue-100 text-blue-800';
      case 'goat': return 'bg-purple-100 text-purple-800';
      case 'poultry': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'cow': return 'Cow Feed';
      case 'goat': return 'Goat Feed';
      case 'poultry': return 'Poultry Feed';
      default: return category;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
      <div className="relative">
        <img
          src={product.imageURL || 'https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg'}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getCategoryColor(product.category)}`}>
            {getCategoryLabel(product.category)}
          </span>
        </div>
        {product.stockKg < 20 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full flex items-center space-x-1">
            <AlertTriangle className="w-3 h-3" />
            <span className="text-xs">Low Stock</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 text-gray-800 group-hover:text-green-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-3">
          <div className="text-green-600 font-bold text-xl">
            ₹{product.pricePerKg}/kg
          </div>
          <div className="text-sm text-gray-500">
            Stock: {product.stockKg}kg
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
          <div className="text-center">
            <div className="font-semibold text-green-600">{product.nutrition.protein}%</div>
            <div className="text-gray-500">Protein</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-blue-600">{product.nutrition.fat}%</div>
            <div className="text-gray-500">Fat</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-yellow-600">{product.nutrition.fiber}%</div>
            <div className="text-gray-500">Fiber</div>
          </div>
        </div>

        <div className="flex space-x-2">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md text-center transition-colors duration-200"
          >
            View Details
          </Link>
          <Link
            to={`/product/${product.id}`}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-3 rounded-md transition-colors duration-200"
          >
            <ShoppingCart className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;