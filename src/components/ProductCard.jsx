import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Plus, Minus, ShoppingCart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    setQuantity(1);
  };

  return (
    <div className="group rounded-xl border border-slate-100 bg-white p-4 shadow-soft transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
      {/* Product Image */}
      <div className="relative mb-4 overflow-hidden rounded-lg">
        <img
          src={product.image}
          alt={product.name}
          className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-slate-700">
          {product.category}
        </span>
      </div>

      {/* Product Info */}
      <div className="mb-4">
        <h3 className="mb-1 text-base font-semibold text-slate-900 line-clamp-2">
          {product.name}
        </h3>
        <p className="mb-2 text-sm text-slate-500 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-bold text-brand">₹{product.price}</span>
          <span className="text-sm text-slate-500">/day</span>
        </div>
      </div>

      {/* Quantity Selector */}
      <div className="mb-4 flex items-center justify-between rounded-lg border border-slate-200 p-1">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
        >
          <Minus size={16} />
        </button>
        <span className="min-w-[2rem] text-center font-medium text-slate-900">
          {quantity}
        </span>
        <button
          onClick={() => setQuantity(quantity + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 font-semibold text-white shadow-soft transition-all duration-200 hover:bg-green-700 hover:shadow-md active:scale-[0.98]"
      >
        <ShoppingCart size={18} />
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;

