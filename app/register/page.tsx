import Link from 'next/link';
import { Metadata } from 'next';
import { Package, Star } from 'lucide-react';
import RegisterForm from '@/components/auth/RegisterForm';

export const metadata: Metadata = {
  title: 'Create Account — Giriraj Marketing',
  description: 'Create your Giriraj Marketing account',
};

const perks = [
  { label: 'Exclusive member pricing', sub: 'Special rates for registered customers' },
  { label: 'Order tracking', sub: 'Real-time status on all your orders' },
  { label: 'Easy reorders', sub: 'Reorder past products in one click' },
  { label: 'Priority support', sub: 'Direct line to our team for queries' },
];

export default function RegisterPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)]">

      {/* ── Left: Brand panel ───────────────────────────────────── */}
      <div className="relative hidden lg:flex lg:w-5/12 flex-col justify-between bg-[#1a365d] px-12 py-14 overflow-hidden">
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#c5a059]/10 blur-3xl" />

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

        <div className="relative z-10 space-y-8">
          <div>
            <h1 className="text-3xl font-extrabold font-['Playfair_Display'] text-white leading-snug mb-3">
              Join thousands of<br />
              <span className="text-[#c5a059]">happy customers</span>
            </h1>
            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              Create your free account and unlock exclusive access to our full product catalogue.
            </p>
          </div>

          <div className="space-y-4">
            {perks.map(({ label, sub }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="mt-0.5 bg-[#c5a059]/20 p-1.5 rounded-lg shrink-0">
                  <Star className="h-3.5 w-3.5 text-[#c5a059]" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{label}</p>
                  <p className="text-gray-400 text-xs">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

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
              Create your account
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Already have an account?{' '}
              <Link
                href="/login"
                className="font-semibold text-[#c5a059] hover:text-[#b8913f] transition-colors"
              >
                Sign in instead
              </Link>
            </p>
          </div>

          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
