'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { Loader2, Mail, Lock, User, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

const registerSchema = z
  .object({
    full_name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const router = useRouter();
  const register_ = useAuthStore((s) => s.register);

  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      setServerError(null);
      await register_({
        email: data.email,
        password: data.password,
        full_name: data.full_name,
      });
      router.push('/login?registered=true');
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'An unexpected error occurred.';
      setServerError(message);
    }
  };

  return (
    <div className="w-full space-y-6">
      {serverError && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-gray-700">Full Name</label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <User className={`h-4 w-4 ${errors.full_name ? 'text-red-400' : 'text-gray-400'}`} />
            </span>
            <input
              type="text"
              autoComplete="name"
              {...register('full_name')}
              placeholder="John Doe"
              className={`w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none transition-all
                focus:ring-2 focus:ring-offset-0
                ${errors.full_name
                  ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
                  : 'border-gray-200 focus:border-[#1a365d] focus:ring-[#1a365d]/10'
                }`}
            />
          </div>
          {errors.full_name && (
            <p className="text-xs text-red-600">{errors.full_name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-gray-700">Email Address</label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <Mail className={`h-4 w-4 ${errors.email ? 'text-red-400' : 'text-gray-400'}`} />
            </span>
            <input
              type="email"
              autoComplete="email"
              {...register('email')}
              placeholder="you@example.com"
              className={`w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none transition-all
                focus:ring-2 focus:ring-offset-0
                ${errors.email
                  ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
                  : 'border-gray-200 focus:border-[#1a365d] focus:ring-[#1a365d]/10'
                }`}
            />
          </div>
          {errors.email && (
            <p className="text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-gray-700">Password</label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <Lock className={`h-4 w-4 ${errors.password ? 'text-red-400' : 'text-gray-400'}`} />
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              {...register('password')}
              placeholder="Min. 6 characters"
              className={`w-full rounded-xl border py-3 pl-10 pr-10 text-sm outline-none transition-all
                focus:ring-2 focus:ring-offset-0
                ${errors.password
                  ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
                  : 'border-gray-200 focus:border-[#1a365d] focus:ring-[#1a365d]/10'
                }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 hover:text-gray-600"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-red-600">{errors.password.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-gray-700">Confirm Password</label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <Lock className={`h-4 w-4 ${errors.confirmPassword ? 'text-red-400' : 'text-gray-400'}`} />
            </span>
            <input
              type={showConfirm ? 'text' : 'password'}
              autoComplete="new-password"
              {...register('confirmPassword')}
              placeholder="Repeat your password"
              className={`w-full rounded-xl border py-3 pl-10 pr-10 text-sm outline-none transition-all
                focus:ring-2 focus:ring-offset-0
                ${errors.confirmPassword
                  ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
                  : 'border-gray-200 focus:border-[#1a365d] focus:ring-[#1a365d]/10'
                }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 hover:text-gray-600"
              tabIndex={-1}
            >
              {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-xs text-red-600">{errors.confirmPassword.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#1a365d] py-3 text-sm font-bold text-white transition-all
            hover:bg-[#1e3f70] focus:outline-none focus:ring-2 focus:ring-[#1a365d]/40 focus:ring-offset-2
            disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Creating account…
            </>
          ) : (
            'Create Account'
          )}
        </button>
      </form>
    </div>
  );
}
