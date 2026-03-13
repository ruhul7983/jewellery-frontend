"use client";

import React from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="bg-white py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        
        {/* Left Side: Contact Information */}
        <div className="lg:col-span-5 space-y-12">
          <div>
            <h2 className="text-sm font-medium tracking-[0.4em] text-stone-400 uppercase mb-4">
              Get in Touch
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-light text-stone-900 leading-tight">
              Visit our Atelier or <br />
              <span className="italic text-stone-500">Reach Out.</span>
            </h3>
          </div>

          <p className="text-stone-500 font-light leading-relaxed max-w-sm">
            Whether you are looking for a bespoke engagement ring or have a 
            question about our collections, our specialists are here to guide you.
          </p>

          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-stone-50 rounded-full text-stone-900">
                <MapPin size={20} strokeWidth={1} />
              </div>
              <div>
                <h4 className="text-[10px] font-bold tracking-widest uppercase text-stone-900 mb-1">Flagship Boutique</h4>
                <p className="text-sm text-stone-500 font-light">123 Artisan Row, Mayfair<br />London, W1K 4QF</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-3 bg-stone-50 rounded-full text-stone-900">
                <Mail size={20} strokeWidth={1} />
              </div>
              <div>
                <h4 className="text-[10px] font-bold tracking-widest uppercase text-stone-900 mb-1">Email Inquiry</h4>
                <p className="text-sm text-stone-500 font-light">concierge@aurum.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-3 bg-stone-50 rounded-full text-stone-900">
                <Clock size={20} strokeWidth={1} />
              </div>
              <div>
                <h4 className="text-[10px] font-bold tracking-widest uppercase text-stone-900 mb-1">Opening Hours</h4>
                <p className="text-sm text-stone-500 font-light">Mon - Sat: 10am - 7pm<br />Sun: By Appointment Only</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Minimalist Contact Form */}
        <div className="lg:col-span-7 bg-stone-50/50 p-8 md:p-12 border border-stone-100">
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400 font-medium">Full Name</label>
                <input 
                  type="text" 
                  placeholder="E.g. Alexander Sterling"
                  className="w-full bg-transparent border-b border-stone-200 py-3 text-sm font-light focus:outline-none focus:border-stone-900 transition-colors placeholder:text-stone-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400 font-medium">Email Address</label>
                <input 
                  type="email" 
                  placeholder="alex@example.com"
                  className="w-full bg-transparent border-b border-stone-200 py-3 text-sm font-light focus:outline-none focus:border-stone-900 transition-colors placeholder:text-stone-300"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-400 font-medium">Subject</label>
              <select className="w-full bg-transparent border-b border-stone-200 py-3 text-sm font-light focus:outline-none focus:border-stone-900 transition-colors text-stone-500">
                <option>General Inquiry</option>
                <option>Bespoke Design Service</option>
                <option>Order Tracking</option>
                <option>Press & Media</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-400 font-medium">Message</label>
              <textarea 
                rows={4}
                placeholder="How can we assist you today?"
                className="w-full bg-transparent border-b border-stone-200 py-3 text-sm font-light focus:outline-none focus:border-stone-900 transition-colors placeholder:text-stone-300 resize-none"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="group w-full md:w-auto px-12 py-4 bg-stone-900 text-white text-[10px] font-medium tracking-[0.3em] uppercase flex items-center justify-center gap-3 hover:bg-stone-800 transition-all active:scale-95"
            >
              Send Message
              <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;