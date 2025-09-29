export interface User {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  role: 'admin' | 'customer';
}

export interface Product {
  id: string;
  name: string;
  category: 'cow' | 'goat' | 'poultry';
  pricePerKg: number;
  stockKg: number;
  description: string;
  nutrition: {
    protein: number;
    fat: number;
    fiber: number;
  };
  imageURL: string;
  createdAt: Date;
}

export interface CartItem {
  productId: string;
  name: string;
  qtyKg: number;
  pricePerKg: number;
  imageURL: string;
}

export interface Order {
  id: string;
  items: {
    productId: string;
    name: string;
    qtyKg: number;
    pricePerKg: number;
  }[];
  totalPrice: number;
  customerId: string;
  customerName: string;
  phone: string;
  address: string;
  status: 'pending' | 'processing' | 'delivered';
  paymentMethod: string;
  createdAt: Date;
}