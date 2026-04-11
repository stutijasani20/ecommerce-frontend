'use client';

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Package, Tag, AlertCircle, Heart } from 'lucide-react';
import { toast } from 'sonner';
import { toggleFavorite, isFavorite } from '@/app/favorites/page';
import type { Product } from '@/types/api';

interface Props {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

// Map category names to a background gradient for the image placeholder
const CATEGORY_COLORS: Record<string, string> = {
  'Fridge Stands': 'from-blue-100 to-blue-200',
  'TV Stands': 'from-indigo-100 to-indigo-200',
  'Washing Machine Stands': 'from-sky-100 to-sky-200',
  'Matka Stands': 'from-amber-100 to-amber-200',
  'Bath Stools': 'from-teal-100 to-teal-200',
  Juicers: 'from-orange-100 to-orange-200',
  Kitchenware: 'from-rose-100 to-rose-200',
};

function placeholderGradient(category: string | null) {
  return CATEGORY_COLORS[category ?? ''] ?? 'from-gray-100 to-gray-200';
}

export default function ProductCard({ product, onAddToCart }: Props) {
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;
  const [favorited, setFavorited] = useState(false);

  useEffect(() => { setFavorited(isFavorite(product.id)); }, [product.id]);

  function handleFavorite(e: React.MouseEvent) {
    e.preventDefault();
    const added = toggleFavorite(product.id);
    setFavorited(added);
    toast.success(added ? 'Added to favorites!' : 'Removed from favorites.');
  }

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-250 hover:-translate-y-1 hover:shadow-lg">

      {/* Image area */}
      <Link href={`/products/${product.id}`} className="relative block aspect-[4/3] overflow-hidden">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${placeholderGradient(product.category)} flex items-center justify-center`}>
            <Package className="w-14 h-14 text-gray-300" />
          </div>
        )}

        {/* Category badge */}
        {product.category && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-white/90 backdrop-blur-sm text-[#1a365d] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
            <Tag className="w-3 h-3" />
            {product.category}
          </span>
        )}

        {/* Favorite button */}
        <button
          onClick={handleFavorite}
          className={`absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center shadow-sm border transition-colors ${
            favorited ? 'bg-rose-500 border-rose-500 text-white' : 'bg-white/90 border-gray-200 text-gray-400 hover:text-rose-500'
          }`}
          title={favorited ? 'Remove from favorites' : 'Save to favorites'}
        >
          <Heart className={`w-3.5 h-3.5 ${favorited ? 'fill-current' : ''}`} />
        </button>

        {/* Out-of-stock overlay */}
        {outOfStock && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" /> Out of Stock
            </span>
          </div>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div className="flex-1">
          <Link href={`/products/${product.id}`}>
            <h3 className="font-bold font-['Playfair_Display'] text-gray-900 text-base leading-snug line-clamp-2 hover:text-[#1a365d] transition-colors">
              {product.name}
            </h3>
          </Link>
          {product.description && (
            <p className="mt-1.5 text-gray-500 text-xs leading-relaxed line-clamp-2">
              {product.description}
            </p>
          )}
        </div>

        {/* Price + stock row */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-extrabold text-[#1a365d] font-['Playfair_Display']">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {lowStock && (
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
              Only {product.stock} left
            </span>
          )}
          {!outOfStock && !lowStock && (
            <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
              In Stock
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1 border-t border-gray-100">
          <Link
            href={`/products/${product.id}`}
            className="flex-1 text-center text-sm font-semibold text-[#1a365d] border border-[#1a365d]/20 py-2 rounded-xl hover:bg-[#1a365d]/5 transition-colors"
          >
            View Details
          </Link>
          <button
            onClick={() => onAddToCart?.(product)}
            disabled={outOfStock}
            className="flex items-center justify-center gap-1.5 flex-1 text-sm font-bold bg-[#1a365d] text-white py-2 rounded-xl
              hover:bg-[#1e3f70] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
