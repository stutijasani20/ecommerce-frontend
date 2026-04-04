import React from 'react';
import Link from 'next/link';
import { Package, Facebook, Twitter, Instagram, Github, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-gray-50/50 text-gray-900 border-gray-200">
      <div className="container mx-auto px-4 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Logo and About */}
          <div className="flex flex-col space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-blue-600 p-1 rounded-lg">
                <Package className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900 uppercase">
                HomeBasics
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-gray-500 font-medium">
              Your one-stop destination for durable appliance stands, household storage solutions, and home utility essentials. Built to last, designed for efficiency.
            </p>
            <div className="flex space-x-2">
              <Link href="#" className="p-2 transition-all hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-xl">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 transition-all hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-xl">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 transition-all hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-xl">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 transition-all hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-xl">
                <Github className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Shop Utility</h3>
            <nav className="flex flex-col space-y-3 text-sm text-gray-600 font-medium">
              <Link href="/category/stands" className="transition-colors hover:text-blue-600">
                Appliance Stands
              </Link>
              <Link href="/category/storage" className="transition-colors hover:text-blue-600">
                Storage & Cleaning
              </Link>
              <Link href="/category/essentials" className="transition-colors hover:text-blue-600">
                Bath & Waste
              </Link>
              <Link href="/new-arrivals" className="transition-colors hover:text-blue-600">
                New Arrivals
              </Link>
            </nav>
          </div>

          {/* Contact Support */}
          <div className="flex flex-col space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Contact Us</h3>
            <nav className="flex flex-col space-y-3 text-sm text-gray-600 font-medium">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-600" />
                <span>support@homebasics.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-blue-600" />
                <span>+1 (800) UTILITY</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-blue-600" />
                <span>123 Utility St, Storage City</span>
              </div>
            </nav>
          </div>

          {/* Business Inquiry */}
          <div className="flex flex-col space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Newsletter</h3>
            <div className="flex flex-col space-y-3">
              <p className="text-xs text-gray-500 font-medium leading-relaxed">
                Connect with us for updates on new product launches and bulk order offers.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full h-10 px-4 text-xs bg-white border border-gray-200 rounded-l-xl focus:outline-none focus:border-blue-500"
                />
                <button className="h-10 px-4 bg-blue-600 text-white text-xs font-bold rounded-r-xl transition-all hover:bg-blue-700 active:scale-95">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 border-t border-gray-200 pt-8 text-center text-xs font-semibold text-gray-400">
          <p>© {currentYear} HomeBasics Utility Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
