"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Eye } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Classic Solitaire Ring",
    price: "$1,250",
    category: "Rings",
    image: "https://images.unsplash.com/photo-1590166223826-12dee1677420?q=80&w=600&auto=format&fit=crop",
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Petite Gold Hoops",
    price: "$450",
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop",
    tag: "New In",
  },
  {
    id: 3,
    name: "Luna Pearl Necklace",
    price: "$890",
    category: "Necklaces",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Bespoke Link Bracelet",
    price: "$2,100",
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop",
    tag: "Limited Edition",
  },
];

const ProductSection = () => {
  return (
    <section className="bg-white py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-sm font-medium tracking-[0.4em] text-stone-400 uppercase mb-4">
          The Collection
        </h2>
        <p className="text-4xl font-serif font-light text-stone-900">
          Timeless <span className="italic">Signatures</span>
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
        {products.map((product) => (
          <div key={product.id} className="group flex flex-col">
            {/* Image Container */}
            <div className="relative aspect-[3/4] overflow-hidden bg-stone-50 mb-6 border border-stone-100 transition-shadow duration-300 group-hover:shadow-md">
              {/* Product Badge */}
              {product.tag && (
                <span className="absolute top-4 left-4 z-10 px-3 py-1 bg-white text-[10px] font-medium tracking-widest uppercase text-stone-900 shadow-sm border border-stone-100">
                  {product.tag}
                </span>
              )}

              {/* Wishlist Button */}
              <button className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm text-stone-400 hover:text-red-400 transition-colors duration-300 border border-stone-100">
                <Heart size={18} strokeWidth={1.5} />
              </button>

              <Link href={`/product/${product.id}`} className="block w-full h-full overflow-hidden">
                {/* Single Static Image */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>

              {/* Quick Actions (Slide Up) */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex gap-2">
                <button className="flex-1 bg-stone-900 text-white text-[10px] font-medium tracking-widest uppercase py-3 flex items-center justify-center gap-2 hover:bg-stone-800 transition-colors">
                  <ShoppingBag size={14} />
                  Add to Bag
                </button>
                <button className="p-3 bg-white text-stone-900 hover:bg-stone-50 transition-colors border border-stone-100">
                  <Eye size={16} />
                </button>
              </div>
            </div>

            {/* Product Details */}
            <div className="text-center">
              <p className="text-[10px] text-stone-400 uppercase tracking-widest mb-1">
                {product.category}
              </p>
              <h3 className="text-sm font-serif text-stone-900 mb-2 group-hover:text-stone-600 transition-colors">
                <Link href={`/product/${product.id}`}>{product.name}</Link>
              </h3>
              <p className="text-sm font-light text-stone-500 tracking-wider">
                {product.price}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Discover More Button */}
      <div className="mt-20 text-center">
        <Link 
          href="/shop" 
          className="inline-block px-12 py-4 border border-stone-200 text-stone-900 text-[10px] font-medium tracking-[0.3em] uppercase transition-all hover:border-stone-900 hover:bg-stone-900 hover:text-white"
        >
          Explore Full Catalog
        </Link>
      </div>
    </section>
  );
};

export default ProductSection;