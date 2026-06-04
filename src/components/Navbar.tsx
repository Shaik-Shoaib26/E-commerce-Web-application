import { Menu, Search, ShoppingBag, X, Sparkles } from 'lucide-react';
import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import clsx from 'clsx';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 h-16 flex border-b border-white/5 bg-slate-950/40 backdrop-blur-xl transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col justify-center">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-black tracking-tighter text-white flex items-center gap-2 group">
              <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-violet-500 rounded-lg flex items-center justify-center text-white shadow-[0_0_15px_rgba(59,130,246,0.5)] group-hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] transition-all duration-300">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">LUMINA</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex gap-6 text-sm font-medium text-slate-400">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) => clsx(
                    "transition-colors",
                    isActive ? "text-white" : "hover:text-white"
                  )}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            <form onSubmit={handleSearch} className="relative hidden lg:block">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-full py-1.5 px-4 pl-10 text-sm w-48 xl:w-64 focus:outline-none focus:ring-1 focus:ring-blue-500/50 text-white placeholder-slate-500 transition-colors"
              />
              <Search className="absolute left-3 top-2 h-4 w-4 text-slate-500" />
            </form>

            <div className="flex items-center space-x-4">
              <Link to="/cart" className="relative p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                <ShoppingBag className="h-5 w-5 text-white" />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-blue-500 text-[10px] flex items-center justify-center rounded-full font-bold text-white transform translate-x-1/4 -translate-y-1/4">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden space-x-4">
            <Link to="/cart" className="relative p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <ShoppingBag className="h-5 w-5 text-white" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-blue-500 text-[10px] flex items-center justify-center rounded-full font-bold text-white transform translate-x-1/4 -translate-y-1/4">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 focus:outline-none"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-white/10 bg-slate-950 absolute top-16 left-0 right-0 shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <form onSubmit={handleSearch} className="px-3 pb-3 relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm focus:outline-none text-white placeholder-slate-500"
              />
              <Search className="absolute left-6 top-2.5 h-4 w-4 text-slate-500" />
            </form>
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => clsx(
                  "block px-3 py-2 rounded-md text-base font-medium",
                  isActive ? "text-white bg-white/10" : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
