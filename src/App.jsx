import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { SellerProvider } from './context/SellerContext';
import ProtectedRoute from './components/ProtectedRoute';
import SellerLayout from './components/SellerLayout';
import Banner from "./components/Banner";
import Categories from "./components/Categories";
import Footer from "./components/Footer";
import Header from "./components/Header";
import InfoSection from "./components/InfoSection";
import CategoryPage from "./pages/CategoryPage";
import CartPage from "./pages/CartPage";
import Dashboard from "./pages/seller/Dashboard";
import Products from "./pages/seller/Products";
import Orders from "./pages/seller/Orders";

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <SellerProvider>
          <Router>
            <div className="min-h-screen">
              <Header />
              <main>
                <Routes>
                  <Route path="/" element={
                    <>
                      <Banner />
                      <Categories />
                      <InfoSection />
                    </>
                  } />
                  <Route path="/category/:categoryName" element={<CategoryPage />} />
                  <Route path="/cart" element={<CartPage />} />

                  {/* Seller Routes */}
                  <Route
                    path="/seller/dashboard"
                    element={
                      <ProtectedRoute>
                        <SellerLayout>
                          <Dashboard />
                        </SellerLayout>
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/seller/products"
                    element={
                      <ProtectedRoute>
                        <SellerLayout>
                          <Products />
                        </SellerLayout>
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/seller/orders"
                    element={
                      <ProtectedRoute>
                        <SellerLayout>
                          <Orders />
                        </SellerLayout>
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </SellerProvider>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;

