import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, CreditCard } from 'lucide-react';

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal, getCartCount } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      alert('Order placed successfully! Thank you for your order.');
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 py-12">
        <div className="mx-auto max-w-2xl px-4">
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
              <ShoppingBag size={40} className="text-slate-400" />
            </div>
            <h2 className="mb-2 text-xl font-semibold text-slate-900">Your cart is empty</h2>
            <p className="mb-6 text-center text-slate-500">
              Looks like you haven't added anything to your cart yet.
            </p>
            <Link
              to="/"
              className="rounded-xl bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-6">
      <div className="mx-auto max-w-7xl px-4">
        {/* Page Header */}
        <div className="mb-6 flex items-center gap-4">
          <Link
            to="/"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Shopping Cart</h1>
            <p className="text-sm text-slate-500">{getCartCount()} items in your cart</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-soft sm:flex-row"
                >
                  {/* Product Image */}
                  <div className="h-32 w-full shrink-0 overflow-hidden rounded-lg sm:h-24 sm:w-24">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-900">{item.name}</h3>
                      <p className="text-sm text-slate-500">{item.category}</p>
                      <p className="mt-1 font-semibold text-brand">₹{item.price}/day</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-4 sm:mt-0">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 rounded-lg border border-slate-200 p-1">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="flex items-center gap-1 text-sm text-red-500 transition-colors hover:text-red-700"
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Item Total */}
                  <div className="flex items-start justify-between border-t border-slate-100 pt-4 sm:block sm:border-t-0 sm:pt-0 sm:text-right">
                    <span className="text-sm text-slate-500 sm:hidden">Subtotal</span>
                    <span className="text-lg font-bold text-slate-900">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-xl border border-slate-100 bg-white p-6 shadow-soft">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">Order Summary</h2>

              <div className="space-y-3 border-b border-slate-100 pb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-medium text-slate-900">₹{getCartTotal().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Delivery Fee</span>
                  <span className="font-medium text-slate-900">₹0</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">GST (18%)</span>
                  <span className="font-medium text-slate-900">
                    ₹{(getCartTotal() * 0.18).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex justify-between border-b border-slate-100 py-4">
                <span className="font-semibold text-slate-900">Total</span>
                <span className="text-xl font-bold text-brand">
                  ₹{(getCartTotal() * 1.18).toLocaleString()}
                </span>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 font-semibold text-white shadow-soft transition-all duration-200 hover:bg-green-700 disabled:opacity-70"
              >
                {isCheckingOut ? (
                  'Processing...'
                ) : (
                  <>
                    <CreditCard size={18} />
                    Proceed to Checkout
                  </>
                )}
              </button>

              <p className="mt-4 text-center text-xs text-slate-400">
                Free delivery on orders above ₹10,000
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

