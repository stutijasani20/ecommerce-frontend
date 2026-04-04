'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, User, Menu, X, Search, Package, Layers, Droplets, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 transition-opacity hover:opacity-90">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Package className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl uppercase">
            HomeBasics
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center space-x-8 md:flex">
          <Link href="/category/stands" className="flex items-center text-sm font-medium text-gray-600 transition-colors hover:text-blue-600">
            <Layers className="mr-1.5 h-4 w-4" />
            Utility Stands
          </Link>
          <Link href="/category/storage" className="flex items-center text-sm font-medium text-gray-600 transition-colors hover:text-blue-600">
            <Droplets className="mr-1.5 h-4 w-4" />
            Storage & Cleaning
          </Link>
          <Link href="/category/essentials" className="flex items-center text-sm font-medium text-gray-600 transition-colors hover:text-blue-600">
            <Trash2 className="mr-1.5 h-4 w-4" />
            Bath & Waste
          </Link>
        </nav>

        {/* Search and User Actions */}
        <div className="flex items-center space-x-4">
          <div className="hidden lg:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search utility items..."
                className="h-10 w-64 rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Link href="/cart" className="relative p-2.5 transition-colors hover:bg-gray-100 rounded-xl group text-gray-600">
              <ShoppingCart className="h-6 w-6 text-current group-hover:text-blue-600" />
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                0
              </span>
            </Link>
            <Link href="/login" className="hidden p-2.5 transition-colors hover:bg-gray-100 rounded-xl group text-gray-600 md:block">
              <User className="h-6 w-6 text-current group-hover:text-blue-600" />
            </Link>
            <button
              className="p-2.5 transition-colors hover:bg-gray-100 rounded-xl md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 top-16 z-40 h-screen w-full bg-white px-4 py-8 animate-in slide-in-from-right-full md:hidden">
          <nav className="flex flex-col space-y-6">
            <Link
              href="/category/stands"
              className="group flex items-center text-lg font-semibold text-gray-900"
              onClick={() => setIsMenuOpen(false)}
            >
              <Layers className="mr-3 h-6 w-6 text-blue-600" />
              Utility Stands
            </Link>
            <Link
              href="/category/storage"
              className="group flex items-center text-lg font-semibold text-gray-900"
              onClick={() => setIsMenuOpen(false)}
            >
              <Droplets className="mr-3 h-6 w-6 text-blue-600" />
              Storage & Cleaning
            </Link>
            <Link
              href="/category/essentials"
              className="group flex items-center text-lg font-semibold text-gray-900"
              onClick={() => setIsMenuOpen(false)}
            >
              <Trash2 className="mr-3 h-6 w-6 text-blue-600" />
              Bath & Waste
            </Link>
            <div className="h-px bg-gray-100" />
            <Link
              href="/login"
              className="group flex items-center text-lg font-semibold text-gray-900"
              onClick={() => setIsMenuOpen(false)}
            >
              <User className="mr-3 h-6 w-6 text-blue-600" />
              Account Login
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
