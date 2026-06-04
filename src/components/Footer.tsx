import React from 'react';
import { Facebook, Instagram, Twitter, Github, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-slate-950/80 backdrop-blur-md border-t border-white/5 transition-colors relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-black tracking-tighter text-white flex items-center gap-2 group">
              <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-violet-500 rounded-lg flex items-center justify-center text-white shadow-[0_0_15px_rgba(59,130,246,0.5)] group-hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] transition-all duration-300">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">LUMINA</span>
            </Link>
            <p className="mt-4 text-[13px] text-slate-400 leading-relaxed font-medium">
              Your one-stop destination for premium products. Delivering excellence and quality right to your doorstep.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-slate-500 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-[11px] font-bold text-slate-300 tracking-[0.2em] uppercase mb-4">
              Shop
            </h3>
            <ul className="space-y-3">
              <li><Link to="/products?category=Electronics" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">Electronics</Link></li>
              <li><Link to="/products?category=Fashion" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">Fashion</Link></li>
              <li><Link to="/products?category=Home" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/products?category=Sports" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">Sports</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-bold text-slate-300 tracking-[0.2em] uppercase mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">Contact</Link></li>
              <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">Press</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-bold text-slate-300 tracking-[0.2em] uppercase mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-white/5 pt-8 flex flex-col items-center md:flex-row justify-between text-[11px] text-slate-500 tracking-wider uppercase font-bold gap-4">
          <div className="flex flex-wrap justify-center gap-6">
            <span>Free Shipping &gt; ₹8000</span>
            <span className="text-blue-500">Secure Checkout</span>
            <span className="hidden sm:inline">Warranty Program</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 items-center">
            <div className="flex gap-2 items-center">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span>Server Status: Online</span>
            </div>
            <span>&copy; {new Date().getFullYear()} LUMINA PLATFORM</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
