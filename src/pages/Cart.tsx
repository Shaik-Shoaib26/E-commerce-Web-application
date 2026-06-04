import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';

export const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center relative z-10 w-full flex-grow">
        <div className="w-24 h-24 bg-slate-900 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-slate-500" />
        </div>
        <h2 className="text-4xl font-black text-white tracking-tighter mb-4 drop-shadow-xl">YOUR CART IS EMPTY</h2>
        <p className="text-slate-400 font-medium mb-8 max-w-md mx-auto">
          Looks like you haven't added anything to your cart yet. Discover our premium collections and find something you love.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-slate-200 text-slate-950 font-bold rounded-full transition shadow-lg shadow-white/10 uppercase tracking-widest text-sm"
        >
          Initialize Checkout
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 w-full">
      <h1 className="text-4xl font-black text-white tracking-tighter mb-12 drop-shadow-xl flex items-center gap-4">
        <ShoppingCartIcon className="w-8 h-8 text-blue-500" /> ACTIVE ORDER
      </h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-2/3">
          <div className="bg-white/5 rounded-3xl border border-white/10 overflow-hidden backdrop-blur-md">
            <ul className="divide-y divide-white/5">
              {cartItems.map((item) => (
                <li key={item.id} className="p-6 flex flex-col sm:flex-row items-center gap-6 group hover:bg-white/[0.02] transition-colors">
                  <div className="w-24 h-24 flex-shrink-0 rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  
                  <div className="flex-grow text-center sm:text-left">
                    <h3 className="text-lg font-bold text-white mb-1">
                      <Link to={`/products/${item.id}`} className="hover:text-blue-400 transition-colors">
                        {item.name}
                      </Link>
                    </h3>
                    <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-500 mb-2">{item.category}</p>
                    <div className="text-lg font-black text-white font-mono">
                      ₹{item.price.toFixed(2)}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="inline-flex items-center bg-slate-900/50 rounded-full border border-white/10 p-1">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 rounded-full outline-none font-bold"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-bold text-sm text-white font-mono">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 rounded-full outline-none font-bold"
                      >
                        +
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-300 transition p-3 bg-red-500/10 rounded-full border border-red-500/20"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="p-4 bg-slate-950/50 border-t border-white/5 flex justify-end">
              <button
                onClick={clearCart}
                className="text-xs uppercase tracking-widest font-bold text-slate-400 hover:text-red-400 transition-colors px-6 py-3"
              >
                Abort Order
              </button>
            </div>
          </div>
        </div>

        <div className="lg:w-1/3">
          <div className="bg-white/5 rounded-3xl border border-white/10 p-8 sticky top-24 backdrop-blur-md">
            <h2 className="text-xl font-black text-white mb-8 tracking-tighter flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-400" /> SECURE CHECKOUT
            </h2>
            
            <div className="space-y-4 mb-8 text-sm font-medium text-slate-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white font-mono">₹{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Priority</span>
                <span className="text-blue-400 font-bold uppercase tracking-wider text-[10px] self-center">
                  {totalPrice > 8000 ? 'Complimentary' : '₹500.00'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax (Estimated)</span>
                <span className="text-white font-mono">₹{(totalPrice * 0.08).toFixed(2)}</span>
              </div>
            </div>
            
            <div className="border-t border-white/10 pt-6 mb-8">
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Auth</span>
                <span className="text-3xl font-black text-white font-mono">
                  ₹{(totalPrice + (totalPrice > 8000 ? 0 : 500) + totalPrice * 0.08).toFixed(2)}
                </span>
              </div>
            </div>
            
            <button className="w-full flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition shadow-lg shadow-blue-500/20 uppercase tracking-widest text-sm">
              Process Payment
              <ArrowRight className="w-5 h-5 ml-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ShoppingCartIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="8" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </svg>
);
