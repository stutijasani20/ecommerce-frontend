'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Upload, X, ImageIcon } from 'lucide-react';
import { toast } from 'sonner';
import type { Product } from '@/types/api';
import apiClient from '@/lib/axios';

const CATEGORIES = [
  'Fridge Stands', 'TV Stands', 'Washing Machine Stands',
  'Matka Stands', 'Bath Stools', 'Juicers', 'Kitchenware',
];

const schema = z.object({
  name:        z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  price:       z.number({ message: 'Enter a valid price' }).positive('Must be > 0'),
  stock:       z.number({ message: 'Enter a valid stock' }).int().min(0, 'Cannot be negative'),
  category:    z.string().optional(),
  image_url:   z.string().optional().or(z.literal('')),
  is_active:   z.boolean(),
});

export type ProductFormValues = z.infer<typeof schema>;

interface Props {
  defaultValues?: Partial<Product>;
  onSubmit: (data: ProductFormValues) => Promise<void>;
  submitLabel: string;
  isSubmitting: boolean;
  serverError: string | null;
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-gray-700">{label}</label>
      {children}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

const inputCls = (err?: string) =>
  `w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-all focus:ring-2 focus:ring-offset-0 ${
    err ? 'border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-[#1a365d] focus:ring-[#1a365d]/10'
  }`;

export default function ProductForm({ defaultValues, onSubmit, submitLabel, isSubmitting, serverError }: Props) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name:        defaultValues?.name        ?? '',
      description: defaultValues?.description ?? '',
      price:       defaultValues?.price       ?? 0,
      stock:       defaultValues?.stock       ?? 0,
      category:    defaultValues?.category    ?? '',
      image_url:   defaultValues?.image_url   ?? '',
      is_active:   defaultValues?.is_active   ?? true,
    },
  });

  const imageUrl = watch('image_url');

  // Re-populate if defaultValues loads async (edit page)
  useEffect(() => {
    if (defaultValues) reset({
      name:        defaultValues.name        ?? '',
      description: defaultValues.description ?? '',
      price:       defaultValues.price       ?? 0,
      stock:       defaultValues.stock       ?? 0,
      category:    defaultValues.category    ?? '',
      image_url:   defaultValues.image_url   ?? '',
      is_active:   defaultValues.is_active   ?? true,
    });
  }, [defaultValues, reset]);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await apiClient.post<{ url: string }>('/upload/image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setValue('image_url', res.data.url, { shouldValidate: true });
      toast.success('Image uploaded successfully!');
    } catch {
      toast.error('Image upload failed. Please try again or paste a URL manually.');
    } finally {
      setUploading(false);
      // Reset the file input so the same file can be re-selected if needed
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {serverError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <Field label="Product Name *" error={errors.name?.message}>
        <input {...register('name')} className={inputCls(errors.name?.message)} placeholder="e.g. Heavy-Duty Fridge Stand" />
      </Field>

      <Field label="Description" error={errors.description?.message}>
        <textarea
          {...register('description')}
          rows={3}
          className={`${inputCls(errors.description?.message)} resize-none`}
          placeholder="Brief product description…"
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Price (₹) *" error={errors.price?.message}>
          <input type="number" step="0.01" min="0" {...register('price', { valueAsNumber: true })} className={inputCls(errors.price?.message)} placeholder="0.00" />
        </Field>
        <Field label="Stock *" error={errors.stock?.message}>
          <input type="number" step="1" min="0" {...register('stock', { valueAsNumber: true })} className={inputCls(errors.stock?.message)} placeholder="0" />
        </Field>
      </div>

      <Field label="Category" error={errors.category?.message}>
        <select {...register('category')} className={inputCls(errors.category?.message)}>
          <option value="">— Select category —</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </Field>

      {/* Image upload */}
      <Field label="Product Image" error={errors.image_url?.message}>
        <div className="space-y-3">
          {/* Preview */}
          {imageUrl ? (
            <div className="relative w-full h-44 rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt="Product preview" className="w-full h-full object-contain" />
              <button
                type="button"
                onClick={() => setValue('image_url', '', { shouldValidate: true })}
                className="absolute top-2 right-2 p-1 bg-white rounded-full shadow border border-gray-200 hover:bg-red-50 hover:border-red-200 transition-colors"
                title="Remove image"
              >
                <X className="w-3.5 h-3.5 text-gray-500" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-center w-full h-44 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 text-gray-400">
              <div className="flex flex-col items-center gap-1">
                <ImageIcon className="w-8 h-8" />
                <span className="text-xs">No image selected</span>
              </div>
            </div>
          )}

          {/* Upload button */}
          <div className="flex items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {uploading
                ? <><Loader2 className="w-4 h-4 animate-spin" /> Uploading…</>
                : <><Upload className="w-4 h-4" /> Upload Image</>
              }
            </button>
            <span className="text-xs text-gray-400">or paste a URL below</span>
          </div>

          {/* Manual URL fallback */}
          <input
            {...register('image_url')}
            className={inputCls(errors.image_url?.message)}
            placeholder="https://res.cloudinary.com/…"
          />

        </div>
      </Field>

      <label className="flex items-center gap-3 cursor-pointer select-none">
        <input type="checkbox" {...register('is_active')} className="w-4 h-4 rounded border-gray-300 text-[#1a365d] focus:ring-[#1a365d]/20" />
        <span className="text-sm font-semibold text-gray-700">Active (visible to customers)</span>
      </label>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center gap-2 bg-[#1a365d] text-white font-bold px-8 py-3 rounded-xl text-sm
            hover:bg-[#1e3f70] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
