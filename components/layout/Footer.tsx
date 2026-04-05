import Link from 'next/link';
import { Package, Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react';

const productLinks = [
  'Fridge Stands',
  'TV Stands',
  'Washing Machine Stands',
  'Matka Stands',
  'Bath Stools',
  'Juicers',
  'Kitchenware Items',
];

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1a365d] text-white">
      <div className="container mx-auto px-4 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="bg-white/10 p-2 rounded-lg">
                <Package className="w-5 h-5 text-[#c5a059]" />
              </div>
              <div className="leading-tight">
                <span className="block font-bold font-['Playfair_Display'] text-white text-lg">Giriraj Marketing</span>
                <span className="block text-[10px] text-gray-400 uppercase tracking-widest">Home & Kitchen Utility</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              A trusted family business supplying quality home and kitchen utility products across Gujarat. Built on honesty, priced fairly.
            </p>
            <div className="flex gap-2">
              <Link href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/8 hover:bg-[#c5a059] text-gray-400 hover:text-white transition-all">
                <Facebook className="w-4 h-4" />
              </Link>
              <Link href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/8 hover:bg-[#c5a059] text-gray-400 hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#c5a059] text-xs font-bold uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-gray-400 text-sm hover:text-[#c5a059] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-[#c5a059] text-xs font-bold uppercase tracking-widest mb-5">Our Products</h4>
            <ul className="space-y-2.5">
              {productLinks.map((p) => (
                <li key={p}>
                  <Link href="#products" className="text-gray-400 text-sm hover:text-[#c5a059] transition-colors">
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#c5a059] text-xs font-bold uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:9426914798" className="flex items-start gap-3 group">
                  <Phone className="w-4 h-4 text-[#c5a059] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-xs">Jignesh Jasani</p>
                    <p className="text-gray-300 text-sm group-hover:text-white transition-colors">+91 9426914798</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="tel:9428233917" className="flex items-start gap-3 group">
                  <Phone className="w-4 h-4 text-[#c5a059] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-xs">Chirag Jasani</p>
                    <p className="text-gray-300 text-sm group-hover:text-white transition-colors">+91 9428233917</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="tel:9428233918" className="flex items-start gap-3 group">
                  <Phone className="w-4 h-4 text-[#c5a059] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-xs">Hiren Jasani</p>
                    <p className="text-gray-300 text-sm group-hover:text-white transition-colors">+91 9428233918</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:girirajmkt2250@gmail.com" className="flex items-start gap-3 group">
                  <Mail className="w-4 h-4 text-[#c5a059] mt-0.5 flex-shrink-0" />
                  <p className="text-gray-300 text-sm group-hover:text-white transition-colors break-all">
                    girirajmkt2250@gmail.com
                  </p>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#c5a059] mt-0.5 flex-shrink-0" />
                <p className="text-gray-400 text-sm">Gujarat, India</p>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© {year} Giriraj Marketing. All rights reserved.</p>
          <p className="text-xs">Home & Kitchen Utility Products — Gujarat, India</p>
        </div>
      </div>
    </footer>
  );
}
