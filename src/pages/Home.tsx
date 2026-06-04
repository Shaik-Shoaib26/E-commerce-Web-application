import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import emailjs from 'emailjs-com';
import { products, categories } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const Home = () => {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Initialize EmailJS (Replace with your actual public key from emailjs.com)
  useEffect(() => {
    emailjs.init('O8T90na3q7kM3JueJ');
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) return;
    
    setLoading(true);
    setMessage('');

    try {
      // Send email using EmailJS
      await emailjs.send(
        'service_lq2wpd7',
        'template_20bbb1a',
        {
          user_email: email,
          to_email: email,
          message: 'Congratulations! You unlocked early access to exclusive drops and strictly limited tech apparel. Get ready for first dibs on our latest collections!',
        },
        'O8T90na3q7kM3JueJ'
      );

      setMessage('✓ Check your email for early access details!');
      setEmail('');
      setTimeout(() => setMessage(''), 5000);
    } catch (error: any) {
      console.error('Full error details:', error);
      const errorMsg = error?.text || error?.message || JSON.stringify(error);
      setMessage(`Error: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 border-b border-white/5 pt-24 pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-purple-900/30 z-0" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2874&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] mb-8 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            New Collection Live
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-tight mb-6 drop-shadow-2xl">
            ELEVATE YOUR <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">EVERYDAY</span>
          </h1>
          <p className="mt-4 text-xl text-slate-300 mb-10 max-w-2xl font-medium">
            Discover curated tech and lifestyle essentials designed for the modern creator.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/products"
              className="px-8 py-4 bg-white text-slate-950 font-bold rounded-full hover:bg-slate-200 transition-colors shadow-lg shadow-white/10"
            >
              Shop Now
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 bg-white/5 text-white font-bold rounded-full border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col items-center text-center backdrop-blur-sm group hover:bg-white/[0.08] transition-colors">
              <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Truck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 tracking-tight">Global Priority</h3>
              <p className="text-slate-400 text-sm font-medium">Encrypted tracking on all premium parcels over ₹8000.</p>
            </div>
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col items-center text-center backdrop-blur-sm group hover:bg-white/[0.08] transition-colors">
              <div className="w-12 h-12 bg-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 tracking-tight">Instant Sync</h3>
              <p className="text-slate-400 text-sm font-medium">Digital assets provisioned instantly to your account.</p>
            </div>
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col items-center text-center backdrop-blur-sm group hover:bg-white/[0.08] transition-colors">
              <div className="w-12 h-12 bg-cyan-500/20 text-cyan-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 tracking-tight">Quantum Secure</h3>
              <p className="text-slate-400 text-sm font-medium">Platform-wide end-to-end payment encryption standard.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-black text-white tracking-tighter">TRENDING LIVE</h2>
            <Link to="/products" className="text-blue-400 text-sm font-bold bg-blue-500/10 px-4 py-2 rounded-full hover:bg-blue-500/20 transition-colors uppercase tracking-widest flex items-center shadow-lg">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 relative overflow-hidden bg-slate-900 border-y border-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20 blur-xl"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-black text-white tracking-tighter mb-4">JOIN THE SYNDICATE</h2>
          <p className="text-slate-400 mb-10 max-w-2xl mx-auto text-lg font-medium">
            Gain early access to exclusive drops and strictly limited tech apparel directly to your inbox.
          </p>
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4" onSubmit={handleSubscribe}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your transmission address..."
              className="flex-grow px-5 py-4 rounded-full border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:ring-1 focus:ring-blue-500/50 focus:outline-none transition-colors"
              required
              disabled={loading}
            />
            <button
              type="submit"
              className="px-8 py-4 bg-white text-slate-950 font-bold rounded-full hover:bg-slate-200 transition-colors shadow-lg disabled:opacity-75 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Subscribe'}
            </button>
          </form>
          {message && (
            <p className={`mt-4 text-sm font-medium ${message.includes('✓') ? 'text-green-400' : 'text-red-400'}`}>
              {message}
            </p>
          )}
        </div>
      </section>
    </div>
  );
};
