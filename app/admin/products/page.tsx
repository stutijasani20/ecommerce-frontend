'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Plus, Search, X, Pencil, Trash2, Loader2, ChevronUp, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';
import { productsApi } from '@/lib/api';
import { useDebounce } from '@/hooks/useDebounce';
import Pagination from '@/components/products/Pagination';
import type { Product, PaginatedResponse } from '@/types/api';

const PAGE_SIZE = 15;

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<keyof Product>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const debouncedSearch = useDebounce(search, 350);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await productsApi.getAll({
        skip: (page - 1) * PAGE_SIZE,
        limit: PAGE_SIZE,
        ...(debouncedSearch && { search: debouncedSearch }),
      });
      if (Array.isArray(data)) {
        setProducts(data as Product[]);
        setTotal((data as Product[]).length);
      } else {
        const p = data as unknown as PaginatedResponse<Product>;
        setProducts(p.items ?? []);
        setTotal(p.total ?? 0);
      }
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);
  useEffect(() => { setPage(1); }, [debouncedSearch]);

  async function handleDelete(id: string) {
    setDeletingId(id);
    try {
      await productsApi.remove(id);
      toast.success('Product deleted successfully.');
      await fetchProducts();
    } catch {
      toast.error('Failed to delete product. Please try again.');
    } finally {
      setDeletingId(null);
      setConfirmDeleteId(null);
    }
  }

  function toggleSort(key: keyof Product) {
    if (sortKey === key) setSortDir((d) => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  }

  const sorted = [...products].sort((a, b) => {
    const av = a[sortKey] ?? ''; const bv = b[sortKey] ?? '';
    const cmp = av < bv ? -1 : av > bv ? 1 : 0;
    return sortDir === 'asc' ? cmp : -cmp;
  });

  function SortIcon({ k }: { k: keyof Product }) {
    if (sortKey !== k) return null;
    return sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 inline ml-1" /> : <ChevronDown className="w-3.5 h-3.5 inline ml-1" />;
  }

  const thCls = 'px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-[#1a365d] select-none';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-['Playfair_Display'] text-[#1a365d]">Products</h1>
          <p className="text-gray-500 text-sm mt-0.5">{total} product{total !== 1 ? 's' : ''} total</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 bg-[#1a365d] text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-[#1e3f70] transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
          <Search className="w-4 h-4 text-gray-400" />
        </span>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products…"
          className="w-full h-10 pl-10 pr-9 text-sm rounded-xl border border-gray-200 bg-white outline-none focus:border-[#1a365d] focus:ring-2 focus:ring-[#1a365d]/10 transition-all"
        />
        {search && (
          <button onClick={() => setSearch('')} className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 hover:text-gray-600">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className={thCls} onClick={() => toggleSort('name')}>Name <SortIcon k="name" /></th>
                <th className={thCls} onClick={() => toggleSort('category')}>Category <SortIcon k="category" /></th>
                <th className={thCls} onClick={() => toggleSort('price')}>Price <SortIcon k="price" /></th>
                <th className={thCls} onClick={() => toggleSort('stock')}>Stock <SortIcon k="stock" /></th>
                <th className={`${thCls} cursor-default`}>Status</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 6 }).map((_, j) => (
                      <td key={j} className="px-4 py-3.5">
                        <div className="h-4 bg-gray-100 rounded animate-pulse" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : sorted.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-sm text-gray-400">
                    No products found.
                  </td>
                </tr>
              ) : (
                sorted.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-gray-900 text-sm">{product.name}</p>
                      {product.description && (
                        <p className="text-xs text-gray-400 line-clamp-1 max-w-xs">{product.description}</p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-gray-500">{product.category ?? '—'}</td>
                    <td className="px-4 py-3.5 text-sm font-bold text-[#1a365d]">
                      ₹{product.price.toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-sm font-semibold ${product.stock === 0 ? 'text-red-600' : product.stock <= 5 ? 'text-amber-600' : 'text-green-600'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-bold ${product.is_active ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {product.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/products/${product.id}`}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-[#1a365d] hover:bg-blue-50 transition-colors"
                          title="Edit"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        {confirmDeleteId === product.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleDelete(product.id)}
                              disabled={deletingId === product.id}
                              className="text-xs font-bold text-white bg-red-500 hover:bg-red-600 px-2.5 py-1 rounded-lg transition-colors disabled:opacity-60 flex items-center gap-1"
                            >
                              {deletingId === product.id && <Loader2 className="w-3 h-3 animate-spin" />}
                              Confirm
                            </button>
                            <button onClick={() => setConfirmDeleteId(null)} className="text-xs font-semibold text-gray-500 hover:text-gray-700 px-2 py-1">
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDeleteId(product.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!loading && total > PAGE_SIZE && (
          <div className="px-4 py-4 border-t border-gray-100 flex justify-center">
            <Pagination currentPage={page} totalPages={Math.ceil(total / PAGE_SIZE)} onPageChange={setPage} />
          </div>
        )}
      </div>
    </div>
  );
}
