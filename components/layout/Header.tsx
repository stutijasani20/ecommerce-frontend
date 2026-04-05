'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Package, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md border-b border-gray-100'
          : 'bg-white/95 backdrop-blur-sm border-b border-gray-100'
      }`}
    >
      {/* Top bar */}
      <div className="bg-[#1a365d] text-white hidden md:block">
        <div className="container mx-auto px-4 lg:px-8 py-1.5 flex justify-end items-center gap-6 text-xs">
          <a href="tel:9426914798" className="flex items-center gap-1.5 hover:text-[#c5a059] transition-colors">
            <Phone className="w-3 h-3" />
            +91 9426914798
          </a>
          <a href="mailto:girirajmkt2250@gmail.com" className="hover:text-[#c5a059] transition-colors">
            girirajmkt2250@gmail.com
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="bg-[#1a365d] p-2 rounded-lg group-hover:bg-[#1e3f70] transition-colors">
            <Package className="h-5 w-5 text-[#c5a059]" />
          </div>
          <div className="leading-tight">
            <span className="block text-lg font-extrabold font-['Playfair_Display'] tracking-tight text-[#1a365d]">
              Giriraj Marketing
            </span>
            <span className="block text-[10px] font-medium text-gray-400 uppercase tracking-widest -mt-0.5">
              Home & Kitchen Utility
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-gray-600 hover:text-[#1a365d] relative group transition-colors"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#c5a059] group-hover:w-full transition-all duration-300 rounded-full" />
            </Link>
          ))}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-4 border-r border-gray-200 pr-4 mr-1">
            <Link href="/login" className="text-sm font-semibold text-gray-600 hover:text-[#1a365d] transition-colors">
              Login
            </Link>
            <Link href="/register" className="text-sm font-semibold text-[#c5a059] hover:text-[#a38047] transition-colors">
              Register
            </Link>
          </div>
          <a
            href="#contact"
            className="hidden md:inline-flex btn-gold items-center gap-2 bg-[#c5a059] text-white text-sm font-bold px-5 py-2 rounded-lg"
          >
            <Phone className="w-4 h-4" />
            Enquire Now
          </a>
          <button
            className="p-2 hover:bg-gray-100 rounded-lg md:hidden transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6 text-gray-700" /> : <Menu className="h-6 w-6 text-gray-700" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl z-50 animate-in slide-in-from-top-2">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center px-3 py-3 text-base font-semibold text-gray-800 hover:text-[#1a365d] hover:bg-gray-50 rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-1">
              <Link
                href="/login"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center px-3 py-3 text-base font-semibold text-gray-800 hover:text-[#1a365d] hover:bg-gray-50 rounded-lg transition-colors"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center px-3 py-3 text-base font-semibold text-[#c5a059] hover:bg-gray-50 rounded-lg transition-colors"
              >
                Register
              </Link>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <a
                href="tel:9426914798"
                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600"
              >
                <Phone className="w-4 h-4 text-[#c5a059]" />
                +91 9426914798
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
