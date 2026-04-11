'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { productsApi } from '@/lib/api';
import ProductForm, { type ProductFormValues } from '@/components/admin/ProductForm';
import type { Product } from '@/types/api';

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    productsApi.getOne(id)
      .then(({ data }) => setProduct(data))
      .catch((err: Error) => setLoadError(err.message));
  }, [id]);

  const handleSubmit = async (data: ProductFormValues) => {
    setIsSubmitting(true);
    setServerError(null);
    try {
      await productsApi.update(id, {
        name: data.name,
        description: data.description || undefined,
        price: data.price,
        stock: data.stock,
        category: data.category || undefined,
        image_url: data.image_url || undefined,
        is_active: data.is_active,
      });
      toast.success('Product updated successfully!');
      router.push('/admin/products');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to update product.';
      setServerError(msg);
      toast.error(msg);
      setIsSubmitting(false);
    }
  };

  if (loadError) {
    return (
      <div className="text-center py-20">
        <p className="text-red-600 font-medium mb-4">{loadError}</p>
        <Link href="/admin/products" className="text-sm font-semibold text-[#1a365d] hover:underline">
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/products" className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold font-['Playfair_Display'] text-[#1a365d]">Edit Product</h1>
          {product && <p className="text-gray-500 text-sm mt-0.5 line-clamp-1">{product.name}</p>}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        {!product ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-[#1a365d]" />
          </div>
        ) : (
          <ProductForm
            defaultValues={product}
            onSubmit={handleSubmit}
            submitLabel="Save Changes"
            isSubmitting={isSubmitting}
            serverError={serverError}
          />
        )}
      </div>
    </div>
  );
}
