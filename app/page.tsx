import React from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Layers, 
  Droplets, 
  Trash2, 
  ShieldCheck, 
  Truck, 
  Star, 
  Zap, 
  Smartphone, 
  Wind,
  Bath,
  Disc
} from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col bg-white">
      {/* Hero Section - Icon Focused */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-800 py-24 text-white lg:py-36">
        <div className="container relative z-10 mx-auto px-4 text-center lg:px-8">
          <div className="mx-auto mb-8 inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold backdrop-blur-md">
            <Zap className="mr-2 h-4 w-4 text-yellow-300" />
            <span>Heavy-Duty Appliance Stands Now Available</span>
          </div>
          <h1 className="mb-8 text-5xl font-black tracking-tight sm:text-7xl lg:text-8xl uppercase">
            Built for <span className="text-blue-200">Strength</span>
          </h1>
          <p className="mx-auto mb-12 max-w-2xl text-lg font-medium text-blue-50 md:text-xl leading-relaxed">
            Premium quality stands for your Refrigerator, Washing Machine, and TV. Durable storage solutions for every corner of your home.
          </p>
          <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-6 sm:space-y-0">
            <Link
              href="/category/stands"
              className="group flex h-16 items-center justify-center rounded-2xl bg-white px-10 text-lg font-black text-blue-600 transition-all hover:bg-blue-50 hover:shadow-2xl active:scale-95"
            >
              Shop Stands
              <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/category/storage"
              className="flex h-16 items-center justify-center rounded-2xl border-2 border-white/20 bg-white/5 px-10 text-lg font-black text-white transition-all hover:bg-white/10 active:scale-95"
            >
              All Storage
            </Link>
          </div>
        </div>

        {/* Decorative background icons */}
        <div className="absolute left-[-5%] top-[10%] opacity-10 animate-pulse">
          <Layers size={300} />
        </div>
        <div className="absolute right-[-5%] bottom-[10%] opacity-10 animate-pulse">
          <Droplets size={300} />
        </div>
      </section>

      {/* Featured Categories - Grid Layout */}
      <section className="py-24 bg-gray-50/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-black uppercase tracking-tight text-gray-900 md:text-5xl">
              Explore Our <span className="text-blue-600">Categories</span>
            </h2>
            <p className="mt-4 text-gray-500 font-bold">Everything you need for a functional home.</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { 
                icon: Layers, 
                title: 'Heavy-Duty Stands', 
                items: 'Fridge, Washing Machine, TV', 
                color: 'bg-blue-600',
                href: '/category/stands'
              },
              { 
                icon: Droplets, 
                title: 'Storage & Cleaning', 
                items: 'Buckets, Tumblers, Juicers', 
                color: 'bg-indigo-600',
                href: '/category/storage'
              },
              { 
                icon: Trash2, 
                title: 'Bath & Waste', 
                items: 'Dustbins, Bath Stools, Patla', 
                color: 'bg-cyan-600',
                href: '/category/essentials'
              },
              { 
                icon: Disc, 
                title: 'Traditional Hardware', 
                items: 'Matka Stands, Kalash Racks', 
                color: 'bg-violet-600',
                href: '/category/hardware'
              },
            ].map((cat, i) => (
              <Link 
                key={i} 
                href={cat.href}
                className="group flex flex-col p-8 rounded-3xl bg-white border border-gray-100 shadow-sm transition-all hover:shadow-xl hover:translate-y-[-4px]"
              >
                <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${cat.color} text-white transition-transform group-hover:scale-110`}>
                  <cat.icon size={28} />
                </div>
                <h3 className="mb-2 text-xl font-black uppercase">{cat.title}</h3>
                <p className="text-sm text-gray-500 font-bold mb-4">{cat.items}</p>
                <span className="text-xs font-black uppercase text-blue-600 group-hover:underline">View Catalog</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlight - Text & Icon Design */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <h2 className="text-4xl font-black uppercase leading-tight md:text-6xl text-gray-900">
                The <span className="text-blue-600 underline underline-offset-8">Ultimate</span> Fridge Stand
              </h2>
              <p className="text-lg text-gray-600 font-medium leading-relaxed">
                Adjustable from 24 to 32 inches. Anti-rust coating. Heavy-duty wheels with 250kg weight capacity. Perfect for all major brands.
              </p>
              <ul className="space-y-4">
                {[
                  '100% Rust-Proof Powder Coated Steel',
                  'Vibration Absorbing Material',
                  '360° Rotating Locking Wheels',
                  'E-Z Installation Process'
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-900 font-bold uppercase text-sm">
                    <ShieldCheck className="mr-3 h-5 w-5 text-blue-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="h-16 rounded-2xl bg-gray-900 px-10 text-lg font-black text-white transition-all hover:bg-gray-800 active:scale-95">
                Check Availability
              </button>
            </div>
            <div className="flex-1 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="h-64 rounded-3xl bg-blue-100 flex items-center justify-center transition-all hover:bg-blue-200">
                  <Layers size={80} className="text-blue-600 opacity-50" />
                </div>
                <div className="h-64 rounded-3xl bg-indigo-100 flex items-center justify-center mt-12 transition-all hover:bg-indigo-200">
                  <Wind size={80} className="text-indigo-600 opacity-50" />
                </div>
                <div className="h-64 rounded-3xl bg-cyan-100 flex items-center justify-center -mt-12 transition-all hover:bg-cyan-200">
                  <Bath size={80} className="text-cyan-600 opacity-50" />
                </div>
                <div className="h-64 rounded-3xl bg-violet-100 flex items-center justify-center transition-all hover:bg-violet-200">
                  <Smartphone size={80} className="text-violet-600 opacity-50" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 border-t border-gray-100 bg-gray-50/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            {[
              { icon: Truck, title: 'Pan-India delivery', desc: 'Secure & Fast' },
              { icon: ShieldCheck, title: 'Quality Assured', desc: 'SGS Certified' },
              { icon: Star, title: 'Trusted Brand', desc: '10k+ Customers' },
              { icon: Zap, title: 'Easy Returns', desc: 'No-Hassle Policy' },
            ].map((badge, i) => (
              <div key={i} className="flex items-center space-x-4 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <badge.icon size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase text-gray-900">{badge.title}</h4>
                  <p className="text-xs text-gray-500 font-bold">{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
