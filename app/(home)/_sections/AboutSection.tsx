"use client";

import React from "react";
import Link from "next/link";
import { Hammer, ShieldCheck, Globe } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Editorial Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full md:w-4/5">
              <img
                src="https://images.unsplash.com/photo-1531995811006-35cb42e1a022?q=80&w=2070&auto=format&fit=crop"
                alt="Craftsmanship"
                className="w-full h-full object-cover shadow-2xl"
              />
              {/* Floating Accent Image */}
              <div className="absolute -bottom-12 -right-8 md:-right-16 w-1/2 aspect-square hidden md:block border-[12px] border-white shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1588444839799-eb64299b9d63?q=80&w=1887&auto=format&fit=crop"
                  alt="Raw Materials"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Side: Brand Narrative */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <h2 className="text-sm font-medium tracking-[0.3em] text-stone-400 uppercase mb-4">
                Our Heritage
              </h2>
              <h3 className="text-4xl md:text-5xl font-serif font-light text-stone-900 leading-tight">
                Crafting Stories in <br />
                <span className="italic text-stone-500">Gold & Stone.</span>
              </h3>
            </div>

            <p className="text-stone-600 text-lg leading-relaxed font-light">
              Founded on the belief that jewelry is more than an accessory—it&apos;s a 
              legacy. Each AURUM piece is meticulously handcrafted in our 
              private atelier, blending ancestral techniques with a modern 
              minimalist vision.
            </p>

            <p className="text-stone-500 text-sm leading-relaxed">
              We source only the finest ethically-mined metals and conflict-free 
              gemstones, ensuring that your symbols of love and milestone 
              achievements carry a soul as pure as their shine.
            </p>

            {/* Core Values Mini-Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-stone-100">
              <div className="space-y-3">
                <Hammer size={20} strokeWidth={1} className="text-stone-900" />
                <h4 className="text-[10px] font-bold tracking-widest uppercase text-stone-900">Handmade</h4>
                <p className="text-xs text-stone-400 leading-tight">Every piece is unique.</p>
              </div>
              <div className="space-y-3">
                <ShieldCheck size={20} strokeWidth={1} className="text-stone-900" />
                <h4 className="text-[10px] font-bold tracking-widest uppercase text-stone-900">Certified</h4>
                <p className="text-xs text-stone-400 leading-tight">18k Solid Gold Only.</p>
              </div>
              <div className="space-y-3">
                <Globe size={20} strokeWidth={1} className="text-stone-900" />
                <h4 className="text-[10px] font-bold tracking-widest uppercase text-stone-900">Ethical</h4>
                <p className="text-xs text-stone-400 leading-tight">Sustainably Sourced.</p>
              </div>
            </div>

            <div className="pt-6">
              <Link 
                href="# " 
                className="text-stone-900 text-xs font-medium tracking-[0.2em] uppercase border-b border-stone-900 pb-2 hover:text-stone-500 hover:border-stone-300 transition-all"
              >
                Read Full Narrative
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;