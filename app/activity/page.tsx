'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Clock, Eye, ShoppingBag, Search, ArrowRight, Trash2, Package } from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const HISTORY_KEY = 'gm_view_history';

export interface ViewedProduct {
  id: string;
  name: string;
  price: number;
  image_url: string | null;
  category: string | null;
  viewedAt: string; // ISO string
}

export function recordView(product: ViewedProduct) {
  if (typeof window === 'undefined') return;
  try {
    const history: ViewedProduct[] = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]');
    const filtered = history.filter((p) => p.id !== product.id);
    filtered.unshift({ ...product, viewedAt: new Date().toISOString() });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered.slice(0, 50)));
  } catch {}
}

function getHistory(): ViewedProduct[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]'); } catch { return []; }
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function groupByDate(items: ViewedProduct[]) {
  const groups: { label: string; items: ViewedProduct[] }[] = [];
  const map = new Map<string, ViewedProduct[]>();

  for (const item of items) {
    const date = new Date(item.viewedAt);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    let label: string;
    if (date.toDateString() === today.toDateString()) label = 'Today';
    else if (date.toDateString() === yesterday.toDateString()) label = 'Yesterday';
    else label = date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

    if (!map.has(label)) {
      map.set(label, []);
      groups.push({ label, items: map.get(label)! });
    }
    map.get(label)!.push(item);
  }
  return groups;
}

function ActivityInner() {
  const [history, setHistory] = useState<ViewedProduct[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setHistory(getHistory());
    setMounted(true);
  }, []);

  function clearHistory() {
    localStorage.removeItem(HISTORY_KEY);
    setHistory([]);
  }

  function removeItem(id: string) {
    const updated = history.filter((p) => p.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    setHistory(updated);
  }

  const groups = groupByDate(history);

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <div className="bg-[#1a365d] text-white py-10">
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          <div>
            <span className="text-[#c5a059] text-xs font-bold uppercase tracking-widest block mb-1">Account</span>
            <h1 className="text-3xl font-extrabold font-['Playfair_Display']">Activity History</h1>
            <p className="text-gray-400 text-sm mt-1">Your recently viewed products.</p>
          </div>
          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-400 border border-white/20 hover:border-red-400/40 px-3 py-2 rounded-lg transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear All
            </button>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-8 max-w-2xl">
        {!mounted || history.length === 0 ? (
          <div className="flex flex-col items-center py-24 gap-4 text-center">
            <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center">
              <Clock className="w-8 h-8 text-amber-300" />
            </div>
            <h2 className="text-xl font-extrabold font-['Playfair_Display'] text-gray-700">No activity yet</h2>
            <p className="text-gray-500 text-sm max-w-xs">
              Products you view will appear here so you can easily find them again.
            </p>
            <Link href="/products" className="inline-flex items-center gap-2 bg-[#1a365d] text-white font-bold px-6 py-3 rounded-xl text-sm hover:bg-[#1e3f70] transition-colors">
              Start Browsing <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Eye, label: 'Products Viewed', value: history.length, color: 'text-blue-700 bg-blue-50' },
                { icon: Search, label: 'Unique Sessions', value: groups.length, color: 'text-amber-700 bg-amber-50' },
                { icon: ShoppingBag, label: 'Categories', value: new Set(history.map((p) => p.category)).size, color: 'text-teal-700 bg-teal-50' },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
                  <div className={`w-8 h-8 ${color.split(' ')[1]} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                    <Icon className={`w-4 h-4 ${color.split(' ')[0]}`} />
                  </div>
                  <p className="text-xl font-extrabold font-['Playfair_Display'] text-[#1a365d]">{value}</p>
                  <p className="text-xs text-gray-500 leading-tight mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            {/* Grouped history */}
            {groups.map(({ label, items }) => (
              <div key={label}>
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">{label}</h2>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden divide-y divide-gray-50">
                  {items.map((product) => (
                    <div key={`${product.id}-${product.viewedAt}`} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50/60 transition-colors group">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                        {product.image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={product.image_url} alt={product.name} className="w-full h-full object-contain p-1" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package className="w-5 h-5 text-gray-300" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link href={`/products/${product.id}`} className="text-sm font-semibold text-gray-900 hover:text-[#1a365d] truncate block transition-colors">
                          {product.name}
                        </Link>
                        <div className="flex items-center gap-2 mt-0.5">
                          {product.category && <span className="text-xs text-gray-400">{product.category}</span>}
                          <span className="text-xs font-bold text-[#1a365d]">₹{product.price.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="text-xs text-gray-400">{timeAgo(product.viewedAt)}</span>
                        <button
                          onClick={() => removeItem(product.id)}
                          className="p-1 rounded text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ActivityPage() {
  return (
    <ProtectedRoute>
      <ActivityInner />
    </ProtectedRoute>
  );
}
