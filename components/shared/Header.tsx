"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
      <div className="flex items-center justify-between max-w-7xl mx-auto px-5 py-4">
        
        {/* Logo */}
        <Link href="/" className="flex items-center">
           <Image 
             src="/logo.png" 
             alt="Perfectors Creative Hub Logo" 
             width={140} 
             height={50} 
             className="object-contain" 
             priority
           />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex gap-6 text-perfectorNavy font-bold text-xs tracking-widest uppercase">
          <Link href="/" className="hover:text-perfectorGold transition-colors">Home</Link>
          <Link href="/creative" className="hover:text-perfectorGold transition-colors">Creative</Link>
          <Link href="/business" className="hover:text-perfectorGold transition-colors">Business</Link>
          <Link href="/events" className="hover:text-perfectorGold transition-colors">Events</Link>
          <Link href="/shop" className="hover:text-perfectorGold transition-colors">Shop</Link>
          <Link href="/team" className="hover:text-perfectorGold transition-colors">Team</Link>
          <Link href="/impact" className="hover:text-perfectorGold transition-colors">Impact</Link>
        </nav>

        {/* Desktop Call to Action */}
        <div className="hidden lg:flex gap-4">
          <button className="px-5 py-2 text-xs text-perfectorNavy font-bold hover:text-perfectorGold transition-all tracking-widest uppercase">
            Log in
          </button>
          <button className="px-5 py-2 text-xs bg-perfectorNavy text-white font-bold rounded hover:bg-perfectorGold hover:text-white transition-all tracking-widest uppercase shadow-md">
            Get Started
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="lg:hidden text-perfectorNavy hover:text-perfectorGold focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-xl">
          <nav className="flex flex-col px-5 py-6 gap-4 text-perfectorNavy font-bold text-sm tracking-widest uppercase">
            <Link href="/" className="hover:text-perfectorGold" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link href="/creative" className="hover:text-perfectorGold" onClick={() => setIsMobileMenuOpen(false)}>Creative</Link>
            <Link href="/business" className="hover:text-perfectorGold" onClick={() => setIsMobileMenuOpen(false)}>Business</Link>
            <Link href="/events" className="hover:text-perfectorGold" onClick={() => setIsMobileMenuOpen(false)}>Events</Link>
            <Link href="/shop" className="hover:text-perfectorGold" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
            <Link href="/team" className="hover:text-perfectorGold" onClick={() => setIsMobileMenuOpen(false)}>Team</Link>
            <Link href="/impact" className="hover:text-perfectorGold" onClick={() => setIsMobileMenuOpen(false)}>Impact</Link>
            <div className="w-full h-px bg-gray-100 my-2"></div>
            <button className="text-left hover:text-perfectorGold">Log in</button>
            <button className="bg-perfectorNavy text-white py-3 rounded text-center hover:bg-perfectorGold transition-colors">Get Started</button>
          </nav>
        </div>
      )}
    </header>
  );
}