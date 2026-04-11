'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, ShoppingBag, TrendingUp, ArrowRight } from 'lucide-react';
import { productsApi } from '@/lib/api';
import type { Product, PaginatedResponse } from '@/types/api';

interface Stats { products: number }

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ products: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const prodRes = await productsApi.getAll({ limit: 1 });
        const prodData = prodRes.data as unknown as PaginatedResponse<Product> | Product[];
        const productCount = Array.isArray(prodData)
          ? (prodData as Product[]).length
          : (prodData as PaginatedResponse<Product>).total ?? 0;
        setStats({ products: productCount });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const statCards = [
    {
      label: 'Total Products',
      value: stats.products,
      icon: Package,
      color: 'bg-blue-50 text-blue-700',
      href: '/admin/products',
    },
    {
      label: 'Manage Products',
      value: 'Add / Edit',
      icon: TrendingUp,
      color: 'bg-green-50 text-green-700',
      href: '/admin/products/new',
    },
    {
      label: 'Orders',
      value: 'View',
      icon: ShoppingBag,
      color: 'bg-indigo-50 text-indigo-700',
      href: '/admin/orders',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold font-['Playfair_Display'] text-[#1a365d]">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back — here's what's happening.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {statCards.map(({ label, value, icon: Icon, color, href }) => (
          <Link
            key={label}
            href={href}
            className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#1a365d] transition-colors" />
            </div>
            <p className="text-2xl font-extrabold font-['Playfair_Display'] text-[#1a365d]">
              {loading && label === 'Total Products'
                ? <span className="inline-block w-12 h-6 bg-gray-100 rounded animate-pulse" />
                : value}
            </p>
            <p className="text-xs text-gray-500 mt-1 font-medium">{label}</p>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-bold text-gray-800 mb-2">Orders</h2>
        <p className="text-sm text-gray-400">
          Use the <Link href="/admin/orders" className="text-[#1a365d] font-semibold hover:underline">Orders page</Link> to look up individual orders by ID.
        </p>
      </div>
    </div>
  );
}
