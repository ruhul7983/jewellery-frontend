"use client";

import React from "react";
import Link from "next/link";
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  ArrowUpRight, 
  Mail 
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { name: "All Collections", href: "/shop" },
      { name: "Engagement Rings", href: "/category/engagement" },
      { name: "Best Sellers", href: "/best-sellers" },
      { name: "New Arrivals", href: "/new-in" },
    ],
    assistance: [
      { name: "Shipping & Returns", href: "/shipping" },
      { name: "Jewelry Care", href: "/care" },
      { name: "Sizing Guide", href: "/sizing" },
      { name: "Contact Concierge", href: "/contact" },
    ],
    company: [
      { name: "Our Story", href: "/about" },
      { name: "Sustainability", href: "/ethical-sourcing" },
      { name: "Store Locator", href: "/stores" },
      { name: "Careers", href: "/careers" },
    ],
  };

  return (
    <footer className="bg-white border-t border-stone-100 pt-20 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Newsletter & Brand */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-stone-50">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="text-3xl font-serif font-light tracking-widest text-stone-900">
              AURUM<span className="font-sans text-xs align-top ml-0.5">®</span>
            </Link>
            <p className="text-sm text-stone-500 font-light leading-relaxed max-w-xs">
              Crafting timeless memories with ethical diamonds and 18k solid gold. 
              Designed for the modern romantic.
            </p>
            <div className="flex space-x-5 text-stone-400">
              <Link href="#" className="hover:text-stone-900 transition-colors"><Instagram size={18} strokeWidth={1.5} /></Link>
              <Link href="#" className="hover:text-stone-900 transition-colors"><Facebook size={18} strokeWidth={1.5} /></Link>
              <Link href="#" className="hover:text-stone-900 transition-colors"><Twitter size={18} strokeWidth={1.5} /></Link>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-8 lg:flex lg:justify-end">
            <div className="w-full lg:max-w-md space-y-4">
              <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase text-stone-900">
                Join the Inner Circle
              </h4>
              <p className="text-sm text-stone-400 font-light italic">
                Subscribe for early access to new collections and private events.
              </p>
              <form className="relative flex items-center mt-4">
                <input 
                  type="email" 
                  placeholder="Your Email Address"
                  className="w-full bg-stone-50 border-none py-4 pl-4 pr-12 text-xs font-light tracking-widest focus:ring-1 focus:ring-stone-200 outline-none transition-all"
                />
                <button 
                  type="submit" 
                  className="absolute right-4 text-stone-900 hover:text-stone-500 transition-colors"
                >
                  <ArrowUpRight size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Middle Section: Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 py-16">
          <div>
            <h5 className="text-[10px] font-bold tracking-[0.3em] uppercase text-stone-900 mb-6">Collections</h5>
            <ul className="space-y-4">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-stone-500 font-light hover:text-stone-900 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-bold tracking-[0.3em] uppercase text-stone-900 mb-6">Customer Care</h5>
            <ul className="space-y-4">
              {footerLinks.assistance.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-stone-500 font-light hover:text-stone-900 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-bold tracking-[0.3em] uppercase text-stone-900 mb-6">Our Atelier</h5>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-stone-500 font-light hover:text-stone-900 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section: Legal & Payments */}
        <div className="pt-10 border-t border-stone-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-[10px] uppercase tracking-widest text-stone-400">
            <span>© {currentYear} AURUM JEWELRY. ALL RIGHTS RESERVED.</span>
            <Link href="/privacy" className="hover:text-stone-900">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-stone-900">Terms of Service</Link>
          </div>
          
          {/* Subtle Payment Icons Placeholder */}
          <div className="flex items-center space-x-4 opacity-40 grayscale">
            <div className="h-4 w-6 bg-stone-200 rounded-sm" title="Visa" />
            <div className="h-4 w-6 bg-stone-200 rounded-sm" title="Mastercard" />
            <div className="h-4 w-6 bg-stone-200 rounded-sm" title="Amex" />
            <div className="h-4 w-6 bg-stone-200 rounded-sm" title="Apple Pay" />
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;