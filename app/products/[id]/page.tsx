'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft, ShoppingCart, Package, Tag,
  AlertCircle, CheckCircle, Minus, Plus, Loader2, Heart,
} from 'lucide-react';
import { toast } from 'sonner';
import { productsApi, cartApi } from '@/lib/api';
import { recordView } from '@/app/activity/page';
import { toggleFavorite, isFavorite } from '@/app/favorites/page';
import type { Product } from '@/types/api';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [cartSuccess, setCartSuccess] = useState(false);
  const [favorited, setFavorited] = useState(false);

  // ── Fetch product ─────────────────────────────────────────────────────
  useEffect(() => {
    if (!id) return;
    setIsLoading(true);
    productsApi
      .getOne(id)
      .then(({ data }) => {
        setProduct(data);
        setFavorited(isFavorite(data.id));
        recordView({ id: data.id, name: data.name, price: data.price, image_url: data.image_url, category: data.category, viewedAt: new Date().toISOString() });
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, [id]);

  // ── Add to cart ───────────────────────────────────────────────────────
  async function handleAddToCart() {
    if (!product) return;
    setAddingToCart(true);
    try {
      await cartApi.addItem(product.id, qty);
      setCartSuccess(true);
      toast.success(`"${product.name}" added to cart!`);
      setTimeout(() => setCartSuccess(false), 3000);
    } catch {
      toast.error('Could not add to cart. Please log in and try again.');
    } finally {
      setAddingToCart(false);
    }
  }

  // ── Loading skeleton ──────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#faf8f5]">
        <div className="container mx-auto px-4 lg:px-8 py-10">
          <div className="h-5 w-32 bg-gray-200 rounded animate-pulse mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="aspect-square bg-gray-200 rounded-3xl animate-pulse" />
            <div className="space-y-4">
              <div className="h-6 bg-gray-200 rounded w-1/3 animate-pulse" />
              <div className="h-10 bg-gray-200 rounded w-3/4 animate-pulse" />
              <div className="h-4 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse" />
              <div className="h-8 bg-gray-200 rounded w-1/3 animate-pulse mt-4" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Error state ───────────────────────────────────────────────────────
  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#faf8f5] flex items-center justify-center">
        <div className="text-center max-w-sm px-4">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="font-bold text-gray-800 text-xl mb-2">Product not found</h2>
          <p className="text-gray-500 text-sm mb-6">{error ?? 'This product does not exist.'}</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1a365d] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const outOfStock = product.stock === 0;
  const maxQty = Math.min(product.stock, 10);

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <div className="container mx-auto px-4 lg:px-8 py-8">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-[#1a365d] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#1a365d] transition-colors">Products</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* ── Left: Image ──────────────────────────────────────────── */}
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-white shadow-md border border-gray-100">
            {product.image_url ? (
              <Image
                src={product.image_url}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                <Package className="w-24 h-24 text-gray-200" />
              </div>
            )}
            {outOfStock && (
              <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] flex items-center justify-center">
                <span className="bg-red-500 text-white text-sm font-bold px-4 py-2 rounded-full">
                  Out of Stock
                </span>
              </div>
            )}
          </div>

          {/* ── Right: Details ───────────────────────────────────────── */}
          <div className="space-y-6">
            {/* Category */}
            {product.category && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#c5a059] bg-[#c5a059]/10 px-3 py-1.5 rounded-full border border-[#c5a059]/20">
                <Tag className="w-3 h-3" />
                {product.category}
              </span>
            )}

            {/* Name */}
            <h1 className="text-3xl md:text-4xl font-extrabold font-['Playfair_Display'] text-[#1a365d] leading-tight">
              {product.name}
            </h1>

            {/* Description */}
            {product.description && (
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-extrabold font-['Playfair_Display'] text-[#1a365d]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            </div>

            {/* Stock badge */}
            <div className="flex items-center gap-2">
              {outOfStock ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 bg-red-50 border border-red-200 px-3 py-1.5 rounded-full">
                  <AlertCircle className="w-4 h-4" /> Out of Stock
                </span>
              ) : product.stock <= 5 ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full">
                  <AlertCircle className="w-4 h-4" /> Only {product.stock} left in stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
                  <CheckCircle className="w-4 h-4" /> In Stock ({product.stock} units)
                </span>
              )}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200" />

            {/* Quantity + Add to cart */}
            {!outOfStock && (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-gray-700 w-20">Quantity</span>
                  <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                    <button
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      disabled={qty <= 1}
                      className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-40 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center text-sm font-bold text-gray-900">{qty}</span>
                    <button
                      onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                      disabled={qty >= maxQty}
                      className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-40 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={addingToCart || cartSuccess}
                  className="flex-1 flex items-center justify-center gap-2.5 bg-[#1a365d] text-white font-bold py-4 rounded-2xl text-base
                    hover:bg-[#1e3f70] transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                >
                  {addingToCart ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Adding…</>
                  ) : cartSuccess ? (
                    <><CheckCircle className="w-5 h-5 text-green-300" /> Added to Cart!</>
                  ) : (
                    <><ShoppingCart className="w-5 h-5" /> Add to Cart</>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const added = toggleFavorite(product.id);
                    setFavorited(added);
                    toast.success(added ? 'Added to favorites!' : 'Removed from favorites.');
                  }}
                  className={`w-14 flex items-center justify-center rounded-2xl border-2 transition-colors shadow-md ${
                    favorited ? 'bg-rose-50 border-rose-300 text-rose-500' : 'bg-white border-gray-200 text-gray-400 hover:border-rose-300 hover:text-rose-400'
                  }`}
                  title={favorited ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Heart className={`w-5 h-5 ${favorited ? 'fill-current' : ''}`} />
                </button>
                </div>
              </div>
            )}

            {/* Product meta */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-3 shadow-sm">
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Product Details</h3>
              <dl className="space-y-2 text-sm">
                {product.category && (
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Category</dt>
                    <dd className="font-medium text-gray-800">{product.category}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-gray-500">Stock</dt>
                  <dd className="font-medium text-gray-800">{product.stock} units</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Product ID</dt>
                  <dd className="font-mono text-gray-500 text-xs">{product.id}</dd>
                </div>
              </dl>
            </div>

            {/* Back link */}
            <button
              onClick={() => router.back()}
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-[#1a365d] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
