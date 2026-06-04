import React from 'react';

export const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 w-full flex-grow">
      <div className="text-center mb-16">
        <h1 className="text-5xl sm:text-7xl font-black text-white tracking-tighter mb-4 drop-shadow-xl">ABOUT LUMINA</h1>
        <p className="text-xl text-slate-400 font-medium">Reimagining the standard of premium retail.</p>
      </div>

      <div className="space-y-12">
        <section>
          <div className="aspect-[21/9] rounded-3xl overflow-hidden mb-8 bg-slate-900 border border-white/5 relative">
            <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay z-10 pointer-events-none"></div>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80" 
              alt="Team collaborating" 
              className="w-full h-full object-cover grayscale opacity-80 mix-blend-luminosity"
            />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-white tracking-tight">Our Mission</h2>
          <p className="text-slate-300 leading-relaxed font-medium">
            At Lumina, our mission is simple: to provide a curated selection of high-quality products that enhance everyday living. We believe that shopping should be a seamless, inspiring experience. Hand-picking every item in our catalog ensures that we only offer products that meet our stringent standards for design, durability, and value.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4 text-white tracking-tight">Our Vision</h2>
            <p className="text-slate-300 leading-relaxed font-medium">
              We envision a world where consumers don't have to compromise between quality and affordability. By bridging the gap between premium manufacturers and mindful consumers, we aim to become the leading digital destination for lifestyle goods. Our focus remains steadfastly on sustainability, ethical sourcing, and uncompromising customer service.
            </p>
          </div>
          <div className="aspect-square rounded-3xl overflow-hidden bg-slate-900 border border-white/5 relative">
            <div className="absolute inset-0 bg-purple-900/20 mix-blend-overlay z-10 pointer-events-none"></div>
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" 
              alt="Our vision" 
              className="w-full h-full object-cover grayscale opacity-80 mix-blend-luminosity"
            />
          </div>
        </section>
      </div>
    </div>
  );
};
