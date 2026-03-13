"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Rings",
    count: "42 Pieces",
    image: "https://images.unsplash.com/photo-1590166223826-12dee1677420?q=80&w=2070&auto=format&fit=crop",
    href: "/category/rings",
    gridClass: "md:col-span-2 md:row-span-2", // Large featured item
  },
  {
    title: "Necklaces",
    count: "38 Pieces",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1887&auto=format&fit=crop",
    href: "/category/necklaces",
    gridClass: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Earrings",
    count: "25 Pieces",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1887&auto=format&fit=crop",
    href: "/category/earrings",
    gridClass: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Bracelets",
    count: "19 Pieces",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop",
    href: "/category/bracelets",
    gridClass: "md:col-span-2 md:row-span-1", // Wide item
  },
];

const CategorySection = () => {
  return (
    <section className="bg-white py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="max-w-xl">
          <h2 className="text-sm font-medium tracking-[0.3em] text-stone-400 uppercase mb-4">
            Shop by Category
          </h2>
          <p className="text-4xl md:text-5xl font-serif font-light text-stone-900">
            Beautifully crafted, <br /> 
            <span className="italic">for every occasion.</span>
          </p>
        </div>
        <Link 
          href="/shop" 
          className="group flex items-center text-sm font-medium tracking-widest uppercase text-stone-900 border-b border-stone-200 pb-1 hover:border-stone-900 transition-all w-fit"
        >
          View All Collections
          <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Modern Bento-style Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
        {categories.map((cat, index) => (
          <Link
            key={index}
            href={cat.href}
            className={`group relative overflow-hidden bg-stone-100 ${cat.gridClass}`}
          >
            {/* Image Container */}
            <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
              />
              {/* Subtle Overlay */}
              <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-stone-900/20 transition-colors duration-500" />
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
              <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-[10px] tracking-[0.2em] uppercase mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {cat.count}
                </p>
                <h3 className="text-2xl md:text-3xl font-serif font-light tracking-wide">
                  {cat.title}
                </h3>
              </div>
              
              {/* Animated Button Line */}
              <div className="mt-4 w-0 group-hover:w-full h-px bg-white/50 transition-all duration-700" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;