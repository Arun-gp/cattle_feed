import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">CF</span>
              </div>
              <span className="font-bold text-xl">CattleFeed</span>
            </div>
            <p className="text-gray-300 mb-4">
              Premium quality cattle feed for healthy livestock. Trusted by farmers across the region.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 hover:text-green-400 cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 hover:text-green-400 cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 hover:text-green-400 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-green-400 transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-green-400 transition-colors">About Us</a></li>
              <li><a href="/contact" className="hover:text-green-400 transition-colors">Contact</a></li>
              <li><a href="/cart" className="hover:text-green-400 transition-colors">Cart</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">Feed Categories</h3>
            <ul className="space-y-2 text-gray-300">
              <li><span className="hover:text-green-400 cursor-pointer transition-colors">Cow Feed</span></li>
              <li><span className="hover:text-green-400 cursor-pointer transition-colors">Goat Feed</span></li>
              <li><span className="hover:text-green-400 cursor-pointer transition-colors">Poultry Feed</span></li>
              <li><span className="hover:text-green-400 cursor-pointer transition-colors">Supplements</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@cattlefeed.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>123 Farm Road, Agricultural District</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2025 CattleFeed. All rights reserved. Built for quality livestock nutrition.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;