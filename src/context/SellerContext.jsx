import { createContext, useContext, useState } from 'react';
import { useAuth } from './AuthContext';

const SellerContext = createContext();

export const useSeller = () => {
  const context = useContext(SellerContext);
  if (!context) {
    throw new Error('useSeller must be used within a SellerProvider');
  }
  return context
};

// Initial dummy data for sellers
const initialProducts = [
  {
    id: 1,
    sellerId: 'seller_001',
    name: 'Premium Exhibition Stall',
    category: 'Fabrication',
    price: 2500,
    description: 'Professional exhibition stall with custom branding',
    quantity: 5,
    availability: 'available',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    sellerId: 'seller_001',
    name: 'Luxury Sofa Set',
    category: 'Furniture',
    price: 800,
    description: '3-seater premium sofa for events',
    quantity: 10,
    availability: 'available',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    sellerId: 'seller_001',
    name: 'LED Wall Panel',
    category: 'Decor',
    price: 1200,
    description: 'Interactive LED display panel',
    quantity: 3,
    availability: 'available',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    sellerId: 'seller_001',
    name: 'Spotlight Setup',
    category: 'Lighting',
    price: 500,
    description: 'Professional spotlight with stand',
    quantity: 8,
    availability: 'unavailable',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop',
  },
];

const initialOrders = [
  {
    id: 'ORD-001',
    sellerId: 'seller_001',
    customerName: 'Alice Johnson',
    eventLocation: 'Mumbai Convention Center',
    startDate: '2024-12-01',
    endDate: '2024-12-03',
    status: 'pending',
    productName: 'Premium Exhibition Stall',
    productId: 1,
    totalAmount: 7500,
  },
  {
    id: 'ORD-002',
    sellerId: 'seller_001',
    customerName: 'Bob Smith',
    eventLocation: 'Hyderabad Marriott',
    startDate: '2024-12-05',
    endDate: '2024-12-07',
    status: 'confirmed',
    productName: 'Luxury Sofa Set',
    productId: 2,
    totalAmount: 2400,
  },
  {
    id: 'ORD-003',
    sellerId: 'seller_001',
    customerName: 'Carol Williams',
    eventLocation: 'Bangalore Tech Park',
    startDate: '2024-11-20',
    endDate: '2024-11-22',
    status: 'completed',
    productName: 'LED Wall Panel',
    productId: 3,
    totalAmount: 3600,
  },
  {
    id: 'ORD-004',
    sellerId: 'seller_001',
    customerName: 'David Brown',
    eventLocation: 'Delhi Exhibition Hall',
    startDate: '2024-12-10',
    endDate: '2024-12-12',
    status: 'in_use',
    productName: 'Spotlight Setup',
    productId: 4,
    totalAmount: 1500,
  },
];

export const SellerProvider = ({ children }) => {
  const { user } = useAuth();
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);

  // Get current seller's products
  const getSellerProducts = () => {
    if (!user?.sellerId) return [];
    return products.filter((p) => p.sellerId === user.sellerId);
  };

  // Get current seller's orders
  const getSellerOrders = () => {
    if (!user?.sellerId) return [];
    return orders.filter((o) => o.sellerId === user.sellerId);
  };

  // Add new product
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      sellerId: user.sellerId,
    };
    setProducts([...products, newProduct]);
    return newProduct;
  };

  // Update product
  const updateProduct = (productId, updatedData) => {
    setProducts(
      products.map((p) =>
        p.id === productId ? { ...p, ...updatedData } : p
      )
    );
  };

  // Delete product
  const deleteProduct = (productId) => {
    setProducts(products.filter((p) => p.id !== productId));
  };

  // Update order status
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(
      orders.map((o) =>
        o.id === orderId ? { ...o, status: newStatus } : o
      )
    );
  };

  // Get dashboard stats
  const getDashboardStats = () => {
    const sellerProducts = getSellerProducts();
    const sellerOrders = getSellerOrders();

    const activeOrders = sellerOrders.filter(
      (o) => o.status === 'pending' || o.status === 'confirmed' || o.status === 'in_use'
    ).length;

    const completedOrders = sellerOrders.filter(
      (o) => o.status === 'completed'
    ).length;

    const totalRevenue = sellerOrders
      .filter((o) => o.status === 'completed')
      .reduce((sum, o) => sum + o.totalAmount, 0);

    return {
      totalProducts: sellerProducts.length,
      activeOrders,
      completedOrders,
      totalRevenue,
    };
  };

  return (
    <SellerContext.Provider
      value={{
        products,
        orders,
        getSellerProducts,
        getSellerOrders,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        getDashboardStats,
      }}
    >
      {children}
    </SellerContext.Provider>
  );
};

