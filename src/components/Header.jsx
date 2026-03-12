import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Store, LogOut, Home } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const Header = () => {
  const { getCartCount } = useCart();
  const { user, login, logout, isSeller } = useAuth();
  const cartCount = getCartCount();
  const navigate = useNavigate();
  const [showLoginMenu, setShowLoginMenu] = useState(false);

  const handleLogin = (role) => {
    login(role);
    setShowLoginMenu(false);
    if (role === 'seller') {
      navigate('/seller/dashboard');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-brand/10 text-center text-xl leading-9">📦</div>
          <div>
            <p className="text-sm font-medium text-slate-500">Event Rental Marketplace</p>
            <h1 className="text-base font-bold text-slate-900 sm:text-lg">Show Rental Company</h1>
          </div>
        </div>

        <div className="hidden flex-1 px-6 md:block">
          <input
            type="text"
            placeholder="Search tents, decor, catering, manpower..."
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              {/* User Info Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowLoginMenu(!showLoginMenu)}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-brand hover:text-brand"
                >
                  <User size={18} />
                  <span className="hidden sm:inline">{user.name}</span>
                </button>

                {showLoginMenu && (
                  <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-100 bg-white py-2 shadow-lg">
                    <div className="border-b border-slate-100 px-4 py-2">
                      <p className="text-sm font-medium text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-500 capitalize">{user.role}</p>
                    </div>
                    {isSeller() && (
                      <>
                        <Link
                          to="/seller/dashboard"
                          onClick={() => setShowLoginMenu(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          <Store size={16} />
                          Dashboard
                        </Link>
                        <Link
                          to="/"
                          onClick={() => setShowLoginMenu(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          <Home size={16} />
                          Back to Home
                        </Link>
                      </>
                    )}
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            /* Login Button with Hover Dropdown */
            <div className="relative group">
              <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-brand hover:text-brand">
                Login
              </button>

              {/* Demo Login Options - Show on hover */}
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-100 bg-white py-2 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <button
                  onClick={() => handleLogin('user')}
                  className="flex w-full items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                >
                  <User size={16} />
                  Login as User
                </button>
                <button
                  onClick={() => handleLogin('seller')}
                  className="flex w-full items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                >
                  <Store size={16} />
                  Login as Seller
                </button>
                <button
                  onClick={() => handleLogin('admin')}
                  className="flex w-full items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                >
                  <User size={16} />
                  Login as Admin
                </button>
              </div>
            </div>
          )}

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-2 rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-green-700"
          >
            <ShoppingCart size={18} />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
