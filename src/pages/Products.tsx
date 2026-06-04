import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Search, Filter, X } from 'lucide-react';
import clsx from 'clsx';

export const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || 'All';
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [localSearch, setLocalSearch] = useState(search);
  const [sortBy, setSortBy] = useState('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch) {
      setSearchParams({ ...Object.fromEntries(searchParams), search: localSearch });
    } else {
      searchParams.delete('search');
      setSearchParams(searchParams);
    }
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Search filter
    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(lowerSearch) || 
        p.description.toLowerCase().includes(lowerSearch)
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        result.sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));
        break;
    }

    return result;
  }, [selectedCategory, search, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <h1 className="text-4xl font-black text-white tracking-tighter">THE CATALOG</h1>
        
        <div className="flex w-full md:w-auto items-center gap-4">
          <form onSubmit={handleSearch} className="relative flex-grow md:flex-grow-0 group">
            <input
              type="text"
              placeholder="Search database..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full md:w-72 pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-full text-sm focus:ring-1 focus:ring-blue-500/50 outline-none text-white placeholder-slate-500 transition-all font-mono"
            />
            <Search className="absolute left-4 top-3.5 h-4 w-4 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
            <button type="submit" className="hidden">Search</button>
          </form>

          <button 
            className="md:hidden p-3 bg-white/5 rounded-full border border-white/10 text-white"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className={clsx(
          "md:w-64 flex-shrink-0 transition-all",
          isFilterOpen ? "block" : "hidden md:block"
        )}>
          <div className="sticky top-24 space-y-8">
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.2em] text-slate-300 uppercase mb-4">Categories</h3>
              <div className="space-y-3">
                {['All', ...categories].map((category) => (
                  <label key={category} className="flex items-center space-x-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="category"
                      value={category}
                      checked={selectedCategory === category}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="form-radio h-4 w-4 text-blue-500 focus:ring-blue-500 border-white/20 bg-slate-900 focus:ring-offset-slate-900"
                    />
                    <span className={clsx(
                      "text-sm font-medium transition-colors cursor-pointer",
                      selectedCategory === category 
                        ? "text-blue-400" 
                        : "text-slate-400 group-hover:text-white"
                    )}>
                      {category}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[11px] font-bold tracking-[0.2em] text-slate-300 uppercase mb-4">Sort By</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-slate-900/50 border border-white/10 text-white text-sm rounded-lg focus:ring-1 focus:ring-blue-500 p-3 outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 text-center bg-white/5 border border-white/10 rounded-2xl w-full h-[300px]">
              <div className="w-16 h-16 bg-slate-900 border border-white/10 rounded-full flex items-center justify-center mb-6">
                <Search className="w-6 h-6 text-slate-500" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">No records found</h2>
              <p className="text-slate-400 max-w-sm mx-auto mb-8 font-mono text-xs">
                Query returned zero matches. Refine search parameters.
              </p>
              <button 
                onClick={() => { setLocalSearch(''); setSearchParams({}); setSelectedCategory('All'); }}
                className="px-6 py-3 bg-white/5 border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition"
              >
                Reset Database Query
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
