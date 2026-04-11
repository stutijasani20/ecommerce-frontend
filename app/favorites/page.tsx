'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Heart, Loader2, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { productsApi, cartApi } from '@/lib/api';
import type { Product } from '@/types/api';

const FAV_KEY = 'gm_favorites';

export function getFavoriteIds(): string[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem(FAV_KEY) ?? '[]'); } catch { return []; }
}
export function toggleFavorite(id: string): boolean {
  const ids = getFavoriteIds();
  const idx = ids.indexOf(id);
  const added = idx === -1;
  if (added) ids.push(id); else ids.splice(idx, 1);
  localStorage.setItem(FAV_KEY, JSON.stringify(ids));
  return added;
}
export function isFavorite(id: string): boolean {
  return getFavoriteIds().includes(id);
}

function FavoritesInner() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState<string | null>(null);

  const loadFavorites = useCallback(async () => {
    setLoading(true);
    const ids = getFavoriteIds();
    if (ids.length === 0) { setProducts([]); setLoading(false); return; }
    const results = await Promise.allSettled(ids.map((id) => productsApi.getOne(id)));
    setProducts(
      results
        .filter((r) => r.status === 'fulfilled')
        .map((r) => (r as PromiseFulfilledResult<{ data: Product }>).value.data),
    );
    setLoading(false);
  }, []);

  useEffect(() => { loadFavorites(); }, [loadFavorites]);

  function handleRemove(id: string) {
    toggleFavorite(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success('Removed from favorites.');
  }

  async function handleAddToCart(product: Product) {
    setAddingId(product.id);
    try {
      await cartApi.addItem(product.id, 1);
      toast.success(`"${product.name}" added to cart!`);
    } catch {
      toast.error('Could not add to cart. Please try again.');
    } finally {
      setAddingId(null);
    }
  }

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <div className="bg-[#1a365d] text-white py-10">
        <div className="container mx-auto px-4 lg:px-8">
          <span className="text-[#c5a059] text-xs font-bold uppercase tracking-widest block mb-1">Account</span>
          <h1 className="text-3xl font-extrabold font-['Playfair_Display']">My Favorites</h1>
          <p className="text-gray-400 text-sm mt-1">
            {loading ? 'Loading…' : `${products.length} saved product${products.length !== 1 ? 's' : ''}`}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-7 h-7 animate-spin text-[#1a365d]" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center py-24 gap-4 text-center">
            <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center">
              <Heart className="w-8 h-8 text-rose-300" />
            </div>
            <h2 className="text-xl font-extrabold font-['Playfair_Display'] text-gray-700">No favorites yet</h2>
            <p className="text-gray-500 text-sm max-w-xs">Browse our products and tap the heart icon to save items here for later.</p>
            <Link href="/products" className="inline-flex items-center gap-2 bg-[#1a365d] text-white font-bold px-6 py-3 rounded-xl text-sm hover:bg-[#1e3f70] transition-colors">
              Browse Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
                {/* Image */}
                <Link href={`/products/${product.id}`} className="block relative h-44 bg-gray-50 overflow-hidden">
                  {product.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={product.image_url} alt={product.name} className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ShoppingBag className="w-10 h-10 text-gray-200" />
                    </div>
                  )}
                </Link>

                <div className="p-4">
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-bold text-gray-900 text-sm line-clamp-1 hover:text-[#1a365d] transition-colors">{product.name}</h3>
                  </Link>
                  {product.category && (
                    <p className="text-xs text-gray-400 mt-0.5">{product.category}</p>
                  )}
                  <p className="text-[#1a365d] font-extrabold text-lg mt-1">₹{product.price.toLocaleString('en-IN')}</p>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={addingId === product.id || product.stock === 0}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-[#1a365d] text-white text-xs font-bold py-2 rounded-lg hover:bg-[#1e3f70] disabled:opacity-60 transition-colors"
                    >
                      {addingId === product.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <ShoppingBag className="w-3 h-3" />}
                      {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                    <button
                      onClick={() => handleRemove(product.id)}
                      className="p-2 rounded-lg text-rose-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                      title="Remove from favorites"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function FavoritesPage() {
  return (
    <ProtectedRoute>
      <FavoritesInner />
    </ProtectedRoute>
  );
}
