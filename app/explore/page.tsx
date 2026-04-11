'use client';

import Link from 'next/link';
import {
  Package, ShoppingBag, Heart, Clock, User, Bell,
  Shield, Settings, Search, LayoutDashboard, ArrowRight,
  Star, Truck, BadgeCheck, HeadphonesIcon,
} from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const features = [
  {
    icon: Package,
    title: 'Browse Products',
    desc: 'Explore our full range of home and kitchen utility products — from fridge stands to kitchenware.',
    href: '/products',
    color: 'bg-blue-50 text-blue-700',
    cta: 'View all products',
  },
  {
    icon: Heart,
    title: 'Favorites',
    desc: 'Save products you love to your personal favorites list and revisit them anytime.',
    href: '/favorites',
    color: 'bg-rose-50 text-rose-700',
    cta: 'My favorites',
  },
  {
    icon: Clock,
    title: 'Activity History',
    desc: 'Review your browsing history, recently viewed products, and past interactions.',
    href: '/activity',
    color: 'bg-amber-50 text-amber-700',
    cta: 'See history',
  },
  {
    icon: User,
    title: 'My Profile',
    desc: 'Manage your personal details, update your display name, and keep your information current.',
    href: '/profile',
    color: 'bg-teal-50 text-teal-700',
    cta: 'Edit profile',
  },
  {
    icon: Bell,
    title: 'Notifications',
    desc: 'Stay updated with order alerts, promotions, and important account notifications.',
    href: '/notifications',
    color: 'bg-violet-50 text-violet-700',
    cta: 'View notifications',
  },
  {
    icon: Shield,
    title: 'Security',
    desc: 'Keep your account safe — change your password and review security settings.',
    href: '/security',
    color: 'bg-green-50 text-green-700',
    cta: 'Security settings',
  },
  {
    icon: Settings,
    title: 'Preferences',
    desc: 'Customise your experience with display, language, and communication preferences.',
    href: '/settings',
    color: 'bg-gray-50 text-gray-700',
    cta: 'Open preferences',
  },
  {
    icon: LayoutDashboard,
    title: 'Dashboard',
    desc: 'Your personal overview — stats, quick links, and a snapshot of your account at a glance.',
    href: '/dashboard',
    color: 'bg-indigo-50 text-indigo-700',
    cta: 'Go to dashboard',
  },
];

const highlights = [
  { icon: BadgeCheck, label: 'Quality Assured', desc: 'Every product meets strict standards.' },
  { icon: Truck, label: 'Fast Delivery', desc: 'Quick dispatch across Gujarat.' },
  { icon: Star, label: 'Trusted Brand', desc: '10+ years, 500+ happy customers.' },
  { icon: HeadphonesIcon, label: '24/7 Support', desc: 'We\'re always here to help.' },
];

function ExploreInner() {
  return (
    <div className="min-h-screen bg-[#faf8f5]">
      {/* Hero */}
      <div className="bg-[#1a365d] text-white py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <span className="text-[#c5a059] text-xs font-bold uppercase tracking-widest block mb-2">Platform Overview</span>
          <h1 className="text-3xl md:text-4xl font-extrabold font-['Playfair_Display'] mb-2">Explore Features</h1>
          <p className="text-gray-300 text-sm max-w-xl">
            Everything available in your Giriraj Marketing account — browse, save, track, and manage your experience.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-10 space-y-12">

        {/* Feature grid */}
        <section>
          <h2 className="text-xl font-extrabold font-['Playfair_Display'] text-[#1a365d] mb-6">All Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {features.map(({ icon: Icon, title, desc, href, color, cta }) => (
              <Link
                key={href}
                href={href}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all group hover:-translate-y-0.5 flex flex-col"
              >
                <div className={`w-11 h-11 ${color.split(' ')[0]} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`w-5 h-5 ${color.split(' ')[1]}`} />
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-[#1a365d] transition-colors">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed flex-1">{desc}</p>
                <div className="flex items-center gap-1 mt-3 text-xs font-semibold text-[#1a365d] group-hover:text-[#c5a059] transition-colors">
                  {cta} <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Why Giriraj Marketing */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h2 className="text-xl font-extrabold font-['Playfair_Display'] text-[#1a365d] mb-2">Why Giriraj Marketing?</h2>
          <p className="text-gray-500 text-sm mb-6">A family business built on trust, quality, and customer care.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {highlights.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="text-center p-4 rounded-xl bg-[#faf8f5] border border-gray-100">
                <div className="w-10 h-10 bg-[#1a365d]/8 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5 text-[#1a365d]" />
                </div>
                <p className="text-sm font-bold text-gray-900">{label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#1a365d] rounded-2xl p-8 text-white text-center">
          <Package className="w-10 h-10 text-[#c5a059] mx-auto mb-4" />
          <h2 className="text-2xl font-extrabold font-['Playfair_Display'] mb-2">Ready to shop?</h2>
          <p className="text-gray-300 text-sm mb-6 max-w-sm mx-auto">Browse our catalogue of home and kitchen utility products, handpicked for quality.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-[#c5a059] text-white font-bold px-6 py-3 rounded-xl text-sm hover:bg-[#a38047] transition-colors"
          >
            Shop Now <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <ProtectedRoute>
      <ExploreInner />
    </ProtectedRoute>
  );
}
