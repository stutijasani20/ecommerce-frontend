'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  HelpCircle, ChevronDown, Phone, Mail, MapPin,
  Package, ShoppingBag, Shield, User, MessageSquare,
} from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const faqs = [
  {
    q: 'How do I place an order?',
    a: 'Browse our products, add items to your cart, and proceed to checkout. You\'ll need to provide a shipping address to complete your order.',
  },
  {
    q: 'How can I track my order?',
    a: 'Once your order is placed, you can look it up from the Admin panel (if you\'re an admin) or contact us directly with your order ID for a status update.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We currently accept cash on delivery and bank transfers. Contact us for bulk order payment arrangements.',
  },
  {
    q: 'Can I return or exchange a product?',
    a: 'Yes, we accept returns within 7 days of delivery for defective or damaged products. Please contact us with your order ID and photos of the issue.',
  },
  {
    q: 'Do you deliver across India?',
    a: 'We primarily serve Gujarat and surrounding areas. For deliveries outside Gujarat, please contact us to check availability and shipping costs.',
  },
  {
    q: 'How do I update my profile or password?',
    a: 'Go to My Profile from your account menu to update your name. To change your password, visit the Security page in your account settings.',
  },
  {
    q: 'How do I save products to favorites?',
    a: 'On any product page, click the heart icon to add it to your Favorites. You can view and manage your saved products from the Favorites page.',
  },
  {
    q: 'Who do I contact for bulk orders?',
    a: 'For bulk orders, call Jignesh Jasani at +91 9426914798 or email us at girirajmkt2250@gmail.com. We offer special pricing for large orders.',
  },
];

const categories = [
  { icon: ShoppingBag, label: 'Orders & Delivery', color: 'bg-blue-50 text-blue-700' },
  { icon: Package, label: 'Products', color: 'bg-amber-50 text-amber-700' },
  { icon: Shield, label: 'Account Security', color: 'bg-green-50 text-green-700' },
  { icon: User, label: 'Profile & Settings', color: 'bg-violet-50 text-violet-700' },
];

function FAQ({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-50 last:border-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50/60 transition-colors"
      >
        <span className="text-sm font-semibold text-gray-900 pr-4">{question}</span>
        <ChevronDown className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-6 pb-4">
          <p className="text-sm text-gray-600 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

function HelpInner() {
  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <div className="bg-[#1a365d] text-white py-10">
        <div className="container mx-auto px-4 lg:px-8">
          <span className="text-[#c5a059] text-xs font-bold uppercase tracking-widest block mb-1">Help Centre</span>
          <h1 className="text-3xl font-extrabold font-['Playfair_Display']">Support</h1>
          <p className="text-gray-400 text-sm mt-1">Find answers or reach out to our team.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-8 max-w-3xl space-y-8">

        {/* Browse by topic */}
        <section>
          <h2 className="text-lg font-extrabold font-['Playfair_Display'] text-[#1a365d] mb-4">Browse by Topic</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {categories.map(({ icon: Icon, label, color }) => (
              <div key={label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center cursor-default hover:shadow-md transition-shadow">
                <div className={`w-10 h-10 ${color.split(' ')[0]} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <Icon className={`w-5 h-5 ${color.split(' ')[1]}`} />
                </div>
                <p className="text-xs font-bold text-gray-700 leading-tight">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-lg font-extrabold font-['Playfair_Display'] text-[#1a365d] mb-4">Frequently Asked Questions</h2>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {faqs.map((faq) => (
              <FAQ key={faq.q} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-lg font-extrabold font-['Playfair_Display'] text-[#1a365d] mb-4">Still need help?</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <a
              href="tel:9426914798"
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow group text-center"
            >
              <div className="w-11 h-11 bg-[#1a365d]/8 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-[#1a365d] transition-colors">
                <Phone className="w-5 h-5 text-[#1a365d] group-hover:text-white transition-colors" />
              </div>
              <p className="text-sm font-bold text-gray-900">Call Us</p>
              <p className="text-xs text-[#1a365d] font-semibold mt-0.5">+91 9426914798</p>
              <p className="text-xs text-gray-400 mt-1">Mon–Sat, 9AM–7PM</p>
            </a>

            <a
              href="mailto:girirajmkt2250@gmail.com"
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow group text-center"
            >
              <div className="w-11 h-11 bg-amber-50 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-[#c5a059] transition-colors">
                <Mail className="w-5 h-5 text-amber-600 group-hover:text-white transition-colors" />
              </div>
              <p className="text-sm font-bold text-gray-900">Email Us</p>
              <p className="text-xs text-[#c5a059] font-semibold mt-0.5 break-all">girirajmkt2250@gmail.com</p>
              <p className="text-xs text-gray-400 mt-1">Reply within same day</p>
            </a>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow text-center">
              <div className="w-11 h-11 bg-indigo-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <MapPin className="w-5 h-5 text-indigo-600" />
              </div>
              <p className="text-sm font-bold text-gray-900">Visit Us</p>
              <p className="text-xs text-gray-600 font-medium mt-0.5">Gujarat, India</p>
              <p className="text-xs text-gray-400 mt-1">In-person enquiries welcome</p>
            </div>
          </div>
        </section>

        {/* Feedback card */}
        <div className="bg-[#1a365d] rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center gap-4">
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <MessageSquare className="w-6 h-6 text-[#c5a059]" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-bold text-sm">Was this page helpful?</h3>
            <p className="text-gray-400 text-xs mt-0.5">We're always improving our support. Share your feedback.</p>
          </div>
          <div className="flex gap-2">
            {['👍 Yes', '👎 No'].map((label) => (
              <button
                key={label}
                className="text-xs font-semibold bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 rounded-lg transition-colors"
                onClick={() => {}}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap gap-3 text-xs">
          {[
            { label: 'My Profile', href: '/profile' },
            { label: 'Security Settings', href: '/security' },
            { label: 'Notifications', href: '/notifications' },
            { label: 'Browse Products', href: '/products' },
            { label: 'My Dashboard', href: '/dashboard' },
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-1 text-[#1a365d] font-semibold hover:text-[#c5a059] transition-colors"
            >
              <HelpCircle className="w-3 h-3" /> {label}
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}

export default function HelpPage() {
  return (
    <ProtectedRoute>
      <HelpInner />
    </ProtectedRoute>
  );
}
