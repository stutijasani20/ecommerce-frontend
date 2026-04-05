import { Suspense } from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Package, CheckCircle } from 'lucide-react';
import LoginForm from '@/components/auth/LoginForm';

export const metadata: Metadata = {
  title: 'Sign In — Giriraj Marketing',
  description: 'Sign in to your Giriraj Marketing account',
};

const highlights = [
  'Browse our full product catalogue',
  'Track your orders in real time',
  'Exclusive deals for registered customers',
  'Quick reorder from your order history',
];

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)]">

      {/* ── Left: Brand panel ───────────────────────────────────── */}
      <div className="relative hidden lg:flex lg:w-5/12 flex-col justify-between bg-[#1a365d] px-12 py-14 overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#c5a059]/10 blur-3xl" />

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 relative z-10">
          <div className="bg-white/10 p-2 rounded-xl">
            <Package className="h-6 w-6 text-[#c5a059]" />
          </div>
          <div className="leading-tight">
            <span className="block text-white font-extrabold font-['Playfair_Display'] text-xl">
              Giriraj Marketing
            </span>
            <span className="block text-gray-400 text-[11px] uppercase tracking-widest">
              Home & Kitchen Utility
            </span>
          </div>
        </Link>

        {/* Hero text */}
        <div className="relative z-10 space-y-8">
          <div>
            <h1 className="text-3xl font-extrabold font-['Playfair_Display'] text-white leading-snug mb-3">
              Welcome back to<br />
              <span className="text-[#c5a059]">your account</span>
            </h1>
            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              Sign in to explore our full range of quality home and kitchen utility products.
            </p>
          </div>

          <ul className="space-y-3">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-sm text-gray-300">
                <CheckCircle className="h-4 w-4 text-[#c5a059] shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer note */}
        <p className="text-gray-500 text-xs relative z-10">
          © {new Date().getFullYear()} Giriraj Marketing. All rights reserved.
        </p>
      </div>

      {/* ── Right: Form panel ───────────────────────────────────── */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:px-16 bg-[#faf8f5]">
        <div className="mx-auto w-full max-w-md">

          {/* Mobile logo */}
          <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="bg-[#1a365d] p-1.5 rounded-lg">
              <Package className="h-5 w-5 text-[#c5a059]" />
            </div>
            <span className="font-bold font-['Playfair_Display'] text-[#1a365d] text-lg">
              Giriraj Marketing
            </span>
          </Link>

          <div className="mb-8">
            <h2 className="text-2xl font-extrabold font-['Playfair_Display'] text-[#1a365d]">
              Sign in to your account
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Don&apos;t have an account?{' '}
              <Link
                href="/register"
                className="font-semibold text-[#c5a059] hover:text-[#b8913f] transition-colors"
              >
                Create one for free
              </Link>
            </p>
          </div>

          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
