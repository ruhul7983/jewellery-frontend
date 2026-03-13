"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen pt-24 pb-12 flex items-center bg-white overflow-hidden">
      {/* Subtle Background Accent (Optional) */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-50 -z-10 translate-x-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Content */}
          <div className="z-10 text-center lg:text-left">
            <span className="inline-block text-xs font-semibold tracking-[0.2em] text-stone-400 uppercase mb-4 animate-fade-in">
              New Collection 2024
            </span>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-stone-900 leading-tight mb-6">
              Modern Elegance <br /> 
              <span className="italic">Redefined.</span>
            </h1>
            
            <p className="max-w-md mx-auto lg:mx-0 text-stone-600 text-lg mb-10 leading-relaxed font-light">
              Discover our curated selection of hand-crafted pieces designed 
              to celebrate life&apos;s most precious moments with timeless grace.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link 
                href="/shop" 
                className="px-10 py-4 bg-stone-900 text-white text-sm font-medium tracking-widest uppercase transition-all hover:bg-stone-800 hover:shadow-xl active:scale-95"
              >
                Shop the Collection
              </Link>
              <Link 
                href="/bespoke" 
                className="group px-10 py-4 bg-transparent border border-stone-200 text-stone-900 text-sm font-medium tracking-widest uppercase transition-all hover:border-stone-900 flex items-center"
              >
                Custom Design
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Social Proof / Stats */}
            <div className="mt-16 flex items-center justify-center lg:justify-start space-x-8 opacity-60">
              <div className="text-center lg:text-left">
                <p className="text-xl font-serif text-stone-900">18k</p>
                <p className="text-[10px] uppercase tracking-tighter">Solid Gold</p>
              </div>
              <div className="w-px h-8 bg-stone-200" />
              <div className="text-center lg:text-left">
                <p className="text-xl font-serif text-stone-900">Ethical</p>
                <p className="text-[10px] uppercase tracking-tighter">Sourcing</p>
              </div>
              <div className="w-px h-8 bg-stone-200" />
              <div className="text-center lg:text-left">
                <p className="text-xl font-serif text-stone-900">Global</p>
                <p className="text-[10px] uppercase tracking-tighter">Shipping</p>
              </div>
            </div>
          </div>

          {/* Right Side: Image Display */}
          <div className="relative group">
            {/* Elegant Border Frame Behind Image */}
            <div className="absolute -top-6 -right-6 w-full h-full border border-stone-100 -z-10 translate-x-4 translate-y-4 transition-transform duration-700 group-hover:translate-x-0 group-hover:translate-y-0" />
            
            <div className="relative overflow-hidden aspect-[4/5] bg-stone-50">
              <img 
                src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=2070&auto=format&fit=crop" 
                alt="Luxury Jewelry Showcase"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-0 bg-white/80 backdrop-blur-md py-4 px-6 shadow-sm border-r border-stone-100">
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone-400 mb-1">Featured</p>
                <p className="text-sm font-serif text-stone-900">The Aurora Necklace</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;