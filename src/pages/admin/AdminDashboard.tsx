import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { collection, getDocs, query, orderBy, where } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { Product, Order } from '../../types';
import { Package, ShoppingBag, TrendingUp, AlertTriangle, Plus, List, BarChart3 } from 'lucide-react';
import AddProduct from './AddProduct';
import ProductList from './ProductList';
import OrderManagement from './OrderManagement';

const AdminDashboard: React.FC = () => {
  const location = useLocation();
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStockProducts: 0,
    pendingOrders: 0,
    totalRevenue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Fetch products
      const productsQuery = query(collection(db, 'products'));
      const productsSnapshot = await getDocs(productsQuery);
      const products: Product[] = [];
      productsSnapshot.forEach(doc => {
        products.push({ id: doc.id, ...doc.data() } as Product);
      });

      // Fetch orders
      const ordersQuery = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
      const ordersSnapshot = await getDocs(ordersQuery);
      const orders: Order[] = [];
      ordersSnapshot.forEach(doc => {
        orders.push({ id: doc.id, ...doc.data() } as Order);
      });

      // Calculate stats
      const totalProducts = products.length;
      const lowStockProducts = products.filter(p => p.stockKg < 20).length;
      const pendingOrders = orders.filter(o => o.status === 'pending').length;
      const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);

      setStats({
        totalProducts,
        lowStockProducts,
        pendingOrders,
        totalRevenue
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: BarChart3 },
    { path: '/admin/add-product', label: 'Add Product', icon: Plus },
    { path: '/admin/products', label: 'Products', icon: Package },
    { path: '/admin/orders', label: 'Orders', icon: List }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
          </div>
          <nav className="mt-6">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors ${
                  location.pathname === item.path ? 'bg-green-50 text-green-600 border-r-2 border-green-600' : ''
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <Routes>
            <Route
              path="/"
              element={
                <div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard Overview</h1>
                  
                  {/* Stats Cards */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow-sm border">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm">Total Products</p>
                          <p className="text-3xl font-bold text-gray-800">{stats.totalProducts}</p>
                        </div>
                        <Package className="w-12 h-12 text-blue-500" />
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-sm border">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm">Low Stock Alert</p>
                          <p className="text-3xl font-bold text-red-500">{stats.lowStockProducts}</p>
                        </div>
                        <AlertTriangle className="w-12 h-12 text-red-500" />
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-sm border">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm">Pending Orders</p>
                          <p className="text-3xl font-bold text-yellow-500">{stats.pendingOrders}</p>
                        </div>
                        <ShoppingBag className="w-12 h-12 text-yellow-500" />
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-sm border">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm">Total Revenue</p>
                          <p className="text-3xl font-bold text-green-500">₹{stats.totalRevenue.toFixed(2)}</p>
                        </div>
                        <TrendingUp className="w-12 h-12 text-green-500" />
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
                    <div className="grid md:grid-cols-3 gap-4">
                      <Link
                        to="/admin/add-product"
                        className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                      >
                        <Plus className="w-8 h-8 text-green-600" />
                        <div>
                          <h3 className="font-semibold text-gray-800">Add New Product</h3>
                          <p className="text-gray-600 text-sm">Add a new product to inventory</p>
                        </div>
                      </Link>

                      <Link
                        to="/admin/orders"
                        className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors"
                      >
                        <List className="w-8 h-8 text-yellow-600" />
                        <div>
                          <h3 className="font-semibold text-gray-800">Manage Orders</h3>
                          <p className="text-gray-600 text-sm">Process pending orders</p>
                        </div>
                      </Link>

                      <Link
                        to="/admin/products"
                        className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                      >
                        <Package className="w-8 h-8 text-blue-600" />
                        <div>
                          <h3 className="font-semibold text-gray-800">View Products</h3>
                          <p className="text-gray-600 text-sm">Manage product inventory</p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              }
            />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/orders" element={<OrderManagement />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;