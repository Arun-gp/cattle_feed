import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Home, ShoppingBag } from 'lucide-react';

const OrderSuccess: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-16">
      <div className="max-w-md mx-auto text-center px-4">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Order Placed Successfully!</h1>
          <p className="text-gray-600 mb-8">
            Thank you for your order. We'll contact you shortly to confirm delivery details.
          </p>
          
          <div className="space-y-4">
            <Link
              to="/"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>Continue Shopping</span>
            </Link>
            
            <div className="text-sm text-gray-500">
              <p>Order confirmation will be sent to your registered phone number</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;