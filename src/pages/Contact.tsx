import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 w-full flex-grow">
      <div className="text-center mb-16">
        <h1 className="text-5xl sm:text-7xl font-black text-white tracking-tighter mb-4 drop-shadow-xl">GET IN TOUCH</h1>
        <p className="text-xl text-slate-400 font-medium">We'd love to hear from you. Our team is always here to chat.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-16">
        <div className="lg:w-1/3 space-y-8">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-2xl border border-white/5">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Email Us</h3>
              <p className="text-slate-400">Our friendly team is here to help.</p>
              <a href="mailto:support@luminacommerce.com" className="text-blue-400 hover:underline font-medium mt-1 inline-block">
                support@luminacommerce.com
              </a>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 bg-purple-500/20 text-purple-400 rounded-2xl border border-white/5">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Office</h3>
              <p className="text-slate-400">Come say hello at our headquarters.</p>
              <p className="text-white font-medium mt-1">
                100 Innovation Drive<br />San Francisco, CA 94105
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 bg-cyan-500/20 text-cyan-400 rounded-2xl border border-white/5">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Phone</h3>
              <p className="text-slate-400">Mon-Fri from 8am to 5pm.</p>
              <p className="text-white font-medium mt-1">
                +1 (555) 000-0000
              </p>
            </div>
          </div>
        </div>

        <div className="lg:w-2/3">
          <form onSubmit={handleSubmit} className="bg-white/5 rounded-3xl shadow-sm border border-white/10 p-8 sm:p-10 backdrop-blur-sm">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 tracking-tighter">Transmission Successful</h3>
                <p className="text-slate-400 font-mono text-sm max-w-sm mx-auto">Packet received. A representative will establish contact shortly.</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-[11px] font-bold text-slate-300 tracking-[0.2em] uppercase mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-4 rounded-xl border border-white/10 bg-slate-900/50 focus:outline-none focus:ring-1 focus:ring-blue-500 text-white transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[11px] font-bold text-slate-300 tracking-[0.2em] uppercase mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-4 rounded-xl border border-white/10 bg-slate-900/50 focus:outline-none focus:ring-1 focus:ring-blue-500 text-white transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-[11px] font-bold text-slate-300 tracking-[0.2em] uppercase mb-2">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-4 rounded-xl border border-white/10 bg-slate-900/50 focus:outline-none focus:ring-1 focus:ring-blue-500 text-white transition-colors resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-white hover:bg-slate-200 text-slate-950 font-bold rounded-xl transition shadow-lg shadow-white/10 flex items-center justify-center uppercase tracking-widest text-sm"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Transmission
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
