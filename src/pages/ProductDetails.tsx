import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { Product, CartItem } from '../types';
import { useCart } from '../contexts/CartContext';
import { Minus, Plus, ShoppingCart, MessageCircle, ArrowLeft } from 'lucide-react';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) {
      fetchProduct(id);
    }
  }, [id]);

  const fetchProduct = async (productId: string) => {
    try {
      const productDoc = await getDoc(doc(db, 'products', productId));
      if (productDoc.exists()) {
        setProduct({ id: productDoc.id, ...productDoc.data() } as Product);
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    
    const cartItem: CartItem = {
      productId: product.id,
      name: product.name,
      qtyKg: quantity,
      pricePerKg: product.pricePerKg,
      imageURL: product.imageURL
    };
    
    addToCart(cartItem);
    navigate('/cart');
  };

  const handleWhatsAppOrder = () => {
    if (!product) return;
    
    const message = `Hi! I'm interested in ordering ${quantity}kg of ${product.name} (₹${product.pricePerKg}/kg). Total: ₹${(product.pricePerKg * quantity).toFixed(2)}`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">Product not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-green-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Products</span>
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            {/* Product Image */}
            <div className="md:w-1/2">
              <img
                src={product.imageURL || 'https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg'}
                alt={product.name}
                className="w-full h-96 md:h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="md:w-1/2 p-8">
              <div className="mb-4">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getCategoryColor(product.category)}`}>
                  {getCategoryLabel(product.category)}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
              
              <div className="text-3xl font-bold text-green-600 mb-6">
                ₹{product.pricePerKg}/kg
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Nutritional Information */}
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">Nutritional Information</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{product.nutrition.protein}%</div>
                    <div className="text-sm text-gray-600">Protein</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{product.nutrition.fat}%</div>
                    <div className="text-sm text-gray-600">Fat</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">{product.nutrition.fiber}%</div>
                    <div className="text-sm text-gray-600">Fiber</div>
                  </div>
                </div>
              </div>

              {/* Stock Information */}
              <div className="flex items-center justify-between mb-6">
                <div className="text-gray-600">
                  <span className="font-semibold">Stock Available:</span> {product.stockKg}kg
                </div>
                {product.stockKg < 20 && (
                  <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">
                    Low Stock!
                  </div>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center space-x-4 mb-6">
                <span className="font-semibold text-gray-700">Quantity:</span>
                <div className="flex items-center border rounded-md">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 border-x min-w-[60px] text-center">
                    {quantity}kg
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockKg, quantity + 1))}
                    className="p-2 hover:bg-gray-100 transition-colors"
                    disabled={quantity >= product.stockKg}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Total Price */}
              <div className="text-xl font-bold text-gray-800 mb-6">
                Total: ₹{(product.pricePerKg * quantity).toFixed(2)}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors"
                  disabled={product.stockKg === 0}
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
                <button
                  onClick={handleWhatsAppOrder}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp Order</span>
                </button>
              </div>

              {product.stockKg === 0 && (
                <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg">
                  This product is currently out of stock.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;