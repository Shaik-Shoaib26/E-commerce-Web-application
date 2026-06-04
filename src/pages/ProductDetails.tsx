import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';

export const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10 w-full flex-grow">
        <h2 className="text-2xl font-bold text-white mb-4">Product not found</h2>
        <Link to="/products" className="text-blue-400 hover:underline">
          Return to directory
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 w-full">
      <Link to="/products" className="inline-flex items-center text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Return to Catalog
      </Link>

      <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
        <div className="md:w-1/2">
          <div className="aspect-square rounded-3xl overflow-hidden bg-slate-900 border border-white/5 relative group">
            <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay z-10 pointer-events-none group-hover:bg-transparent transition-colors"></div>
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
        
        <div className="md:w-1/2 flex flex-col justify-center">
          <div className="mb-4">
            <span className="inline-flex items-center px-2 py-1 rounded border border-white/10 bg-white/5 text-[10px] font-bold tracking-[0.2em] text-slate-300 uppercase">
              {product.category}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4 tracking-tighter drop-shadow-xl">
            {product.name}
          </h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-blue-500 fill-blue-500' : 'text-slate-800 fill-slate-800'} mr-0.5`} 
                />
              ))}
            </div>
            <span className="text-xs font-mono font-medium text-slate-400">
              {product.rating} / {product.reviews} REV
            </span>
          </div>
          
          <div className="text-4xl font-black text-white mb-6 font-mono tracking-tighter">
            ₹{product.price.toFixed(2)}
          </div>
          
          <p className="text-slate-400 text-lg leading-relaxed mb-8 font-medium">
            {product.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 border-t border-b border-white/5 py-8">
            <div className="inline-flex items-center bg-slate-900/50 rounded-full border border-white/10 p-1">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-full text-slate-400 hover:text-white hover:bg-white/5 outline-none flex items-center justify-center transition-colors font-bold text-lg"
              >
                -
              </button>
              <span className="font-bold font-mono w-8 text-center text-white">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-full text-slate-400 hover:text-white hover:bg-white/5 outline-none flex items-center justify-center transition-colors font-bold text-lg"
              >
                +
              </button>
            </div>
            <button 
              onClick={() => addToCart(product, quantity)}
              className="flex-grow w-full flex justify-center items-center px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition shadow-lg shadow-blue-500/20 uppercase tracking-widest text-sm cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5 mr-3" />
              Add to Cart
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center text-sm font-medium text-slate-400">
              <ShieldCheck className="w-5 h-5 mr-4 text-green-400" />
              1 Year Genuine Warranty
            </div>
            <div className="flex items-center text-sm font-medium text-slate-400">
              <Truck className="w-5 h-5 mr-4 text-blue-400" />
              Free shipping on orders over ₹8000
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="mt-32 pt-16 border-t border-white/5">
          <h2 className="text-3xl font-black text-white tracking-tighter mb-12">YML_RECOMMENDATIONS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map(rp => (
              <ProductCard key={rp.id} product={rp} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
