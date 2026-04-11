'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBag, Heart, Clock, Package, ArrowRight,
  User, Bell, Shield, Settings, Search, LayoutDashboard,
} from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuthStore } from '@/store/authStore';
import { cartApi } from '@/lib/api';

interface DashboardStats {
  cartItems: number;
  favorites: number;
}

function DashboardInner() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<DashboardStats>({ cartItems: 0, favorites: 0 });
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const [cartRes] = await Promise.allSettled([cartApi.get()]);
        const cartItems = cartRes.status === 'fulfilled' ? (cartRes.value.data.items?.length ?? 0) : 0;
        const favorites: string[] = JSON.parse(localStorage.getItem('gm_favorites') ?? '[]');
        setStats({ cartItems, favorites: favorites.length });
      } finally {
        setLoadingStats(false);
      }
    }
    loadStats();
  }, []);

  const firstName = user?.full_name?.split(' ')[0] ?? 'there';

  const quickLinks = [
    { label: 'Browse Products', icon: Package, href: '/products', color: 'bg-blue-50 text-blue-700', desc: 'Explore our full catalogue' },
    { label: 'My Favorites', icon: Heart, href: '/favorites', color: 'bg-rose-50 text-rose-700', desc: 'Products you\'ve saved' },
    { label: 'Activity History', icon: Clock, href: '/activity', color: 'bg-amber-50 text-amber-700', desc: 'Your recent browsing' },
    { label: 'Notifications', icon: Bell, href: '/notifications', color: 'bg-violet-50 text-violet-700', desc: 'Alerts & updates' },
    { label: 'My Profile', icon: User, href: '/profile', color: 'bg-teal-50 text-teal-700', desc: 'View & edit your info' },
    { label: 'Security', icon: Shield, href: '/security', color: 'bg-green-50 text-green-700', desc: 'Password & account safety' },
    { label: 'Preferences', icon: Settings, href: '/settings', color: 'bg-gray-50 text-gray-700', desc: 'Customize your experience' },
    { label: 'Explore Features', icon: Search, href: '/explore', color: 'bg-indigo-50 text-indigo-700', desc: 'What\'s available on the platform' },
  ];

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      {/* Header banner */}
      <div className="bg-[#1a365d] text-white py-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-2xl font-extrabold font-['Playfair_Display'] text-[#c5a059]">
              {user?.full_name?.charAt(0).toUpperCase() ?? 'U'}
            </div>
            <div>
              <p className="text-[#c5a059] text-xs font-bold uppercase tracking-widest">Welcome back</p>
              <h1 className="text-2xl font-extrabold font-['Playfair_Display']">Hi, {firstName}!</h1>
              <p className="text-gray-400 text-sm">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-8 space-y-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            {
              label: 'Cart Items',
              value: loadingStats ? null : stats.cartItems,
              icon: ShoppingBag,
              href: '/products',
              color: 'text-blue-700',
              bg: 'bg-blue-50',
            },
            {
              label: 'Favorites',
              value: loadingStats ? null : stats.favorites,
              icon: Heart,
              href: '/favorites',
              color: 'text-rose-700',
              bg: 'bg-rose-50',
            },
            {
              label: 'My Dashboard',
              value: <LayoutDashboard className="w-5 h-5" />,
              icon: null,
              href: '/dashboard',
              color: 'text-[#1a365d]',
              bg: 'bg-[#1a365d]/5',
            },
          ].map(({ label, value, icon: Icon, href, color, bg }) => (
            <Link
              key={label}
              href={href}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow group"
            >
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                {Icon ? <Icon className={`w-5 h-5 ${color}`} /> : <span className={color}>{value}</span>}
              </div>
              <p className={`text-2xl font-extrabold font-['Playfair_Display'] ${color}`}>
                {loadingStats && label !== 'My Dashboard' ? (
                  <span className="inline-block w-8 h-6 bg-gray-100 rounded animate-pulse" />
                ) : Icon ? value : null}
              </p>
              <p className="text-xs text-gray-500 mt-1 font-medium">{label}</p>
            </Link>
          ))}
        </div>

        {/* Quick links */}
        <div>
          <h2 className="text-lg font-extrabold font-['Playfair_Display'] text-[#1a365d] mb-4">Quick Access</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {quickLinks.map(({ label, icon: Icon, href, color, desc }) => (
              <Link
                key={href}
                href={href}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 hover:shadow-md transition-all group hover:-translate-y-0.5"
              >
                <div className={`w-9 h-9 ${color.split(' ')[0]} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon className={`w-4 h-4 ${color.split(' ')[1]}`} />
                </div>
                <p className="text-sm font-bold text-gray-900 group-hover:text-[#1a365d] transition-colors">{label}</p>
                <p className="text-xs text-gray-400 mt-0.5 leading-tight">{desc}</p>
                <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#1a365d] mt-2 transition-colors" />
              </Link>
            ))}
          </div>
        </div>

        {/* Account info card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-800 mb-4 font-['Playfair_Display']">Account Details</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-sm text-gray-500">Full Name</span>
              <span className="text-sm font-semibold text-gray-900">{user?.full_name || '—'}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-sm text-gray-500">Email Address</span>
              <span className="text-sm font-semibold text-gray-900">{user?.email}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-sm text-gray-500">Account Status</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${user?.is_active ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
                {user?.is_active ? 'Active' : 'Inactive'}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-500">Account Type</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                {user?.is_admin ? 'Administrator' : 'Customer'}
              </span>
            </div>
          </div>
          <Link href="/profile" className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-[#1a365d] hover:text-[#c5a059] transition-colors">
            Edit Profile <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardInner />
    </ProtectedRoute>
  );
}
