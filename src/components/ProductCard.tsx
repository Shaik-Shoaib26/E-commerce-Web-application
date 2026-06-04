import { Star, ShoppingCart } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white/5 border border-white/10 p-4 rounded-2xl group hover:bg-white/[0.08] transition-all flex flex-col h-full">
      <Link to={`/products/${product.id}`} className="block">
        <div className="aspect-square rounded-xl bg-slate-900 mb-4 overflow-hidden relative border border-white/5">
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {product.featured ? (
            <div className="absolute top-2 right-2 px-2 py-1 bg-blue-500/20 text-blue-400 text-[10px] rounded border border-blue-500/20 font-bold uppercase tracking-wider z-10">
              Featured
            </div>
          ) : (
            <div className="absolute top-2 right-2 px-2 py-1 bg-slate-950/80 backdrop-blur text-slate-300 text-[10px] rounded border border-white/10 font-bold uppercase tracking-wider z-10">
              {product.category}
            </div>
          )}
        </div>
      </Link>
      
      <div className="flex flex-col flex-grow">
        <Link to={`/products/${product.id}`} className="block">
          <h3 className="text-white font-semibold mb-1 truncate group-hover:text-blue-400 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-slate-400 text-xs mb-3 font-mono tracking-tighter flex items-center gap-1">
          {product.rating} <Star className="w-3 h-3 text-current fill-current ml-0.5 mr-1" /> / {product.reviews} REV
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-lg font-bold text-white">
            ₹{product.price.toFixed(2)}
          </span>
          
          <button
            onClick={() => addToCart(product)}
            className="p-2 bg-blue-600 rounded-lg text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/20 cursor-pointer"
            title="Add to cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
