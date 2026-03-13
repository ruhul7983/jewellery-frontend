"use client";

import React from "react";
import { Star, Quote, CheckCircle2 } from "lucide-react";

const reviews = [
  {
    id: 1,
    author: "Sophia Rhymes",
    location: "London, UK",
    rating: 5,
    product: "Classic Solitaire Ring",
    text: "The craftsmanship is simply unparalleled. It catches the light in a way that photos cannot capture. A truly timeless piece that I will cherish forever.",
  },
  {
    id: 2,
    author: "James Sterling",
    location: "New York, USA",
    rating: 5,
    product: "Custom Anniversary Band",
    text: "The bespoke process was seamless. From the first sketch to the final polish, the team treated my vision with such respect. My wife was speechless.",
  },
  {
    id: 3,
    author: "Elena Rossi",
    location: "Milan, Italy",
    rating: 5,
    product: "Luna Pearl Necklace",
    text: "Minimalism at its finest. It's delicate yet makes a statement. I wear it daily and the quality of the 18k gold remains as brilliant as day one.",
  },
];

const ReviewSection = () => {
  return (
    <section className="bg-stone-50 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <Quote className="text-stone-200 mb-6" size={40} strokeWidth={1} />
          <h2 className="text-sm font-medium tracking-[0.4em] text-stone-400 uppercase mb-4">
            Testimonials
          </h2>
          <p className="text-4xl font-serif font-light text-stone-900">
            Voices of <span className="italic">Elegance</span>
          </p>
        </div>

        {/* Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-white p-10 border border-stone-100 shadow-sm flex flex-col justify-between transition-transform duration-500 hover:-translate-y-2"
            >
              <div>
                {/* Star Rating */}
                <div className="flex space-x-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      fill="currentColor" 
                      className="text-stone-800" 
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-stone-600 font-serif italic leading-relaxed mb-8">
                  "{review.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 border-t border-stone-50 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-stone-900 tracking-wide">
                    {review.author}
                  </h4>
                  <p className="text-[10px] text-stone-400 uppercase tracking-widest mt-1">
                    {review.location}
                  </p>
                </div>
                
                <div className="flex items-center gap-1.5 text-stone-400">
                  <span className="text-[10px] uppercase font-medium tracking-tighter">Verified</span>
                  <CheckCircle2 size={12} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Philosophy Note */}
        <div className="mt-20 text-center">
          <p className="text-stone-400 text-sm font-light italic">
            Over 10,000 memories captured in gold since 2012.
          </p>
        </div>

      </div>
    </section>
  );
};

export default ReviewSection;