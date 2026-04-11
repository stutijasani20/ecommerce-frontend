import { PackageX } from 'lucide-react';
import ProductCard from './ProductCard';
import type { Product } from '@/types/api';

// ─── Skeleton card ────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="flex flex-col bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-gray-100" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-100 rounded w-3/4" />
        <div className="h-3 bg-gray-100 rounded w-full" />
        <div className="h-3 bg-gray-100 rounded w-2/3" />
        <div className="flex justify-between items-center pt-1">
          <div className="h-6 bg-gray-100 rounded w-20" />
          <div className="h-5 bg-gray-100 rounded w-16" />
        </div>
        <div className="flex gap-2 pt-2 border-t border-gray-100">
          <div className="h-9 bg-gray-100 rounded-xl flex-1" />
          <div className="h-9 bg-gray-100 rounded-xl flex-1" />
        </div>
      </div>
    </div>
  );
}

interface Props {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  onAddToCart?: (product: Product) => void;
}

export default function ProductGrid({ products, isLoading, error, onAddToCart }: Props) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-4">
          <PackageX className="w-7 h-7 text-red-400" />
        </div>
        <h3 className="font-bold text-gray-800 mb-1">Could not load products</h3>
        <p className="text-gray-500 text-sm max-w-xs">{error}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-4">
          <PackageX className="w-7 h-7 text-gray-300" />
        </div>
        <h3 className="font-bold text-gray-800 mb-1">No products found</h3>
        <p className="text-gray-500 text-sm">Try a different search term or category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}
