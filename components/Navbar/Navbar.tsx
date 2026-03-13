"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Search, 
  User, 
  ShoppingBag, 
  Heart, 
  Menu, 
  X, 
  ChevronDown 
} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for a sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "New In", href: "/new-in" },
    { name: "Collections", href: "/collections", hasDropdown: true },
    { name: "Earrings", href: "/earrings" },
    { name: "Necklaces", href: "/necklaces" },
    { name: "About Us", href: "/about" },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 border-b border-stone-100 ${
        isScrolled ? "bg-white/90 backdrop-blur-md py-3 shadow-sm" : "bg-white py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-600 hover:text-stone-900 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Left: Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.slice(0, 3).map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="group flex items-center text-sm font-medium text-stone-600 hover:text-stone-900 tracking-wide uppercase transition-colors"
              >
                {link.name}
                {link.hasDropdown && <ChevronDown size={14} className="ml-1 opacity-50 group-hover:rotate-180 transition-transform" />}
              </Link>
            ))}
          </div>

          {/* Center: Brand Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl lg:text-3xl font-serif font-light tracking-widest text-stone-900">
              AURUM<span className="font-sans text-xs align-top ml-0.5">®</span>
            </Link>
          </div>

          {/* Right: Icons & Remaining Links */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            <div className="hidden lg:flex items-center space-x-8 mr-4">
              {navLinks.slice(3).map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className="text-sm font-medium text-stone-600 hover:text-stone-900 tracking-wide uppercase transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <button className="text-stone-600 hover:text-stone-900 transition-colors">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link href="/wishlist" className="hidden sm:block text-stone-600 hover:text-stone-900 transition-colors">
              <Heart size={20} strokeWidth={1.5} />
            </Link>
            <Link href="/account" className="text-stone-600 hover:text-stone-900 transition-colors">
              <User size={20} strokeWidth={1.5} />
            </Link>
            <button className="relative text-stone-600 hover:text-stone-900 transition-colors">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 bg-stone-900 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                0
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-screen border-t border-stone-100 bg-white" : "max-h-0"}`}>
        <div className="px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block px-3 py-4 text-base font-medium text-stone-600 border-b border-stone-50"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex justify-around">
            <Link href="/wishlist" className="flex flex-col items-center text-stone-500">
              <Heart size={20} />
              <span className="text-[10px] mt-1 uppercase">Wishlist</span>
            </Link>
            <Link href="/search" className="flex flex-col items-center text-stone-500">
              <Search size={20} />
              <span className="text-[10px] mt-1 uppercase">Search</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;