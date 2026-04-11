'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { productsApi } from '@/lib/api';
import ProductForm, { type ProductFormValues } from '@/components/admin/ProductForm';

export default function NewProductPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleSubmit = async (data: ProductFormValues) => {
    setIsSubmitting(true);
    setServerError(null);
    try {
      await productsApi.create({
        name: data.name,
        description: data.description || undefined,
        price: data.price,
        stock: data.stock,
        category: data.category || undefined,
        image_url: data.image_url || undefined,
        is_active: data.is_active,
      });
      toast.success('Product created successfully!');
      router.push('/admin/products');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to create product.';
      setServerError(msg);
      toast.error(msg);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/products" className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold font-['Playfair_Display'] text-[#1a365d]">New Product</h1>
          <p className="text-gray-500 text-sm mt-0.5">Add a new product to the catalogue.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <ProductForm
          onSubmit={handleSubmit}
          submitLabel="Create Product"
          isSubmitting={isSubmitting}
          serverError={serverError}
        />
      </div>
    </div>
  );
}
