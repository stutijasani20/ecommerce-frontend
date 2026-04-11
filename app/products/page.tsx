'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { toast } from 'sonner';
import { productsApi } from '@/lib/api';
import { useDebounce } from '@/hooks/useDebounce';
import ProductGrid from '@/components/products/ProductGrid';
import Pagination from '@/components/products/Pagination';
import { cartApi } from '@/lib/api';
import type { Product, PaginatedResponse } from '@/types/api';

const PAGE_SIZE = 12;

const CATEGORIES = [
  'All',
  'Fridge Stands',
  'TV Stands',
  'Washing Machine Stands',
  'Matka Stands',
  'Bath Stools',
  'Juicers',
  'Kitchenware',
];

// ─── Inner component (uses useSearchParams) ───────────────────────────────────
function ProductsInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Derive controlled state from URL
  const urlSearch = searchParams.get('search') ?? '';
  const urlCategory = searchParams.get('category') ?? 'All';
  const urlPage = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10));

  const [searchInput, setSearchInput] = useState(urlSearch);
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [addingId, setAddingId] = useState<string | null>(null);

  const debouncedSearch = useDebounce(searchInput, 400);

  // ── Sync debounced search → URL ──────────────────────────────────────
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (debouncedSearch) {
      params.set('search', debouncedSearch);
    } else {
      params.delete('search');
    }
    params.set('page', '1'); // reset page on new search
    router.replace(`/products?${params.toString()}`, { scroll: false });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  // ── Fetch products whenever URL params change ─────────────────────────
  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const filters = {
        skip: (urlPage - 1) * PAGE_SIZE,
        limit: PAGE_SIZE,
        ...(urlSearch && { search: urlSearch }),
        ...(urlCategory !== 'All' && { category: urlCategory }),
      };
      const { data } = await productsApi.getAll(filters);

      // Handle both paginated ({items, total}) and plain array responses
      if (Array.isArray(data)) {
        setProducts(data as Product[]);
        setTotal((data as Product[]).length);
      } else {
        const paginated = data as unknown as PaginatedResponse<Product>;
        setProducts(paginated.items ?? []);
        setTotal(paginated.total ?? 0);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load products.');
    } finally {
      setIsLoading(false);
    }
  }, [urlSearch, urlCategory, urlPage]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // ── Helpers ───────────────────────────────────────────────────────────
  function setCategory(cat: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === 'All') params.delete('category');
    else params.set('category', cat);
    params.set('page', '1');
    router.replace(`/products?${params.toString()}`, { scroll: false });
  }

  function setPage(page: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(page));
    router.replace(`/products?${params.toString()}`, { scroll: false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleAddToCart(product: Product) {
    setAddingId(product.id);
    try {
      await cartApi.addItem(product.id, 1);
      toast.success(`"${product.name}" added to cart!`);
    } catch {
      toast.error('Could not add to cart. Please log in and try again.');
    } finally {
      setAddingId(null);
    }
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      {/* ── Page header ────────────────────────────────────────────────── */}
      <div className="bg-[#1a365d] text-white py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <span className="text-[#c5a059] text-xs font-bold uppercase tracking-widest block mb-2">
            Browse Our Range
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold font-['Playfair_Display'] mb-2">
            All Products
          </h1>
          <p className="text-gray-300 text-sm">
            {isLoading ? 'Loading…' : `${total} product${total !== 1 ? 's' : ''} available`}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-8 space-y-6">

        {/* ── Search + filter row ─────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search input */}
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <Search className="w-4 h-4 text-gray-400" />
            </span>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search products…"
              className="w-full h-11 pl-10 pr-10 text-sm rounded-xl border border-gray-200 bg-white shadow-sm outline-none
                focus:border-[#1a365d] focus:ring-2 focus:ring-[#1a365d]/10 transition-all"
            />
            {searchInput && (
              <button
                onClick={() => setSearchInput('')}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort/filter hint */}
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filter by category below</span>
          </div>
        </div>

        {/* ── Category pills ──────────────────────────────────────────── */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${
                urlCategory === cat
                  ? 'bg-[#1a365d] text-white border-[#1a365d] shadow-sm'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#1a365d] hover:text-[#1a365d]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Results count ───────────────────────────────────────────── */}
        {!isLoading && !error && (
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>
              {total > 0
                ? `Showing ${(urlPage - 1) * PAGE_SIZE + 1}–${Math.min(urlPage * PAGE_SIZE, total)} of ${total}`
                : ''}
            </span>
            {urlSearch && (
              <span>
                Results for <strong className="text-gray-800">&ldquo;{urlSearch}&rdquo;</strong>
              </span>
            )}
          </div>
        )}

        {/* ── Product grid ────────────────────────────────────────────── */}
        <ProductGrid
          products={products}
          isLoading={isLoading}
          error={error}
          onAddToCart={handleAddToCart}
        />

        {/* ── Pagination ──────────────────────────────────────────────── */}
        {!isLoading && !error && total > PAGE_SIZE && (
          <div className="pt-4 pb-8 flex flex-col items-center gap-3">
            <Pagination
              currentPage={urlPage}
              totalPages={totalPages}
              onPageChange={setPage}
            />
            <p className="text-xs text-gray-400">
              Page {urlPage} of {totalPages}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Wrap in Suspense because useSearchParams requires it
export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#faf8f5] flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-[#1a365d] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ProductsInner />
    </Suspense>
  );
}
