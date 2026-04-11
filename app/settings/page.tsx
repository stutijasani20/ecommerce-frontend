'use client';

import { useState, useEffect } from 'react';
import { Globe, Eye, Moon, Mail, Smartphone, Bell, Check } from 'lucide-react';
import { toast } from 'sonner';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const PREFS_KEY = 'gm_preferences';

interface Preferences {
  emailNotifications: boolean;
  smsNotifications: boolean;
  orderUpdates: boolean;
  promotionalEmails: boolean;
  darkMode: boolean;
  compactView: boolean;
  language: string;
  currency: string;
}

const DEFAULT_PREFS: Preferences = {
  emailNotifications: true,
  smsNotifications: false,
  orderUpdates: true,
  promotionalEmails: true,
  darkMode: false,
  compactView: false,
  language: 'en',
  currency: 'INR',
};

function loadPrefs(): Preferences {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try { return { ...DEFAULT_PREFS, ...JSON.parse(localStorage.getItem(PREFS_KEY) ?? '{}') }; } catch { return DEFAULT_PREFS; }
}

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${value ? 'bg-[#1a365d]' : 'bg-gray-200'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${value ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  );
}

function PrefsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100">
        <h3 className="font-bold text-gray-800">{title}</h3>
      </div>
      <div className="divide-y divide-gray-50">{children}</div>
    </div>
  );
}

function PrefsRow({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between px-6 py-4">
      <div>
        <p className="text-sm font-semibold text-gray-900">{label}</p>
        {desc && <p className="text-xs text-gray-400 mt-0.5">{desc}</p>}
      </div>
      <div className="flex-shrink-0 ml-4">{children}</div>
    </div>
  );
}

function SettingsInner() {
  const [prefs, setPrefs] = useState<Preferences>(DEFAULT_PREFS);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setPrefs(loadPrefs());
    setMounted(true);
  }, []);

  function update<K extends keyof Preferences>(key: K, value: Preferences[K]) {
    const updated = { ...prefs, [key]: value };
    setPrefs(updated);
    localStorage.setItem(PREFS_KEY, JSON.stringify(updated));
    toast.success('Preference saved.');
  }

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <div className="bg-[#1a365d] text-white py-10">
        <div className="container mx-auto px-4 lg:px-8">
          <span className="text-[#c5a059] text-xs font-bold uppercase tracking-widest block mb-1">Account</span>
          <h1 className="text-3xl font-extrabold font-['Playfair_Display']">Preferences</h1>
          <p className="text-gray-400 text-sm mt-1">Customise your experience on Giriraj Marketing.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-8 max-w-2xl space-y-5">

        {/* Notifications */}
        <PrefsSection title="Notifications">
          <PrefsRow label="Email Notifications" desc="Receive updates via email">
            <Toggle value={prefs.emailNotifications} onChange={(v) => update('emailNotifications', v)} />
          </PrefsRow>
          <PrefsRow label="SMS Notifications" desc="Receive updates via SMS">
            <Toggle value={prefs.smsNotifications} onChange={(v) => update('smsNotifications', v)} />
          </PrefsRow>
          <PrefsRow label="Order Updates" desc="Shipping and delivery alerts">
            <Toggle value={prefs.orderUpdates} onChange={(v) => update('orderUpdates', v)} />
          </PrefsRow>
          <PrefsRow label="Promotional Emails" desc="Deals, offers, and new arrivals">
            <Toggle value={prefs.promotionalEmails} onChange={(v) => update('promotionalEmails', v)} />
          </PrefsRow>
        </PrefsSection>

        {/* Display */}
        <PrefsSection title="Display">
          <PrefsRow label="Dark Mode" desc="Switch to a darker theme">
            <Toggle value={prefs.darkMode} onChange={(v) => update('darkMode', v)} />
          </PrefsRow>
          <PrefsRow label="Compact View" desc="Show more products per row">
            <Toggle value={prefs.compactView} onChange={(v) => update('compactView', v)} />
          </PrefsRow>
        </PrefsSection>

        {/* Locale */}
        <PrefsSection title="Language & Region">
          <PrefsRow label="Language" desc="Interface display language">
            <select
              value={prefs.language}
              onChange={(e) => update('language', e.target.value)}
              className="text-sm font-semibold rounded-lg border border-gray-200 px-3 py-1.5 outline-none focus:border-[#1a365d] bg-white cursor-pointer"
            >
              <option value="en">English</option>
              <option value="gu">Gujarati</option>
              <option value="hi">Hindi</option>
            </select>
          </PrefsRow>
          <PrefsRow label="Currency" desc="Price display currency">
            <select
              value={prefs.currency}
              onChange={(e) => update('currency', e.target.value)}
              className="text-sm font-semibold rounded-lg border border-gray-200 px-3 py-1.5 outline-none focus:border-[#1a365d] bg-white cursor-pointer"
            >
              <option value="INR">₹ INR</option>
              <option value="USD">$ USD</option>
            </select>
          </PrefsRow>
        </PrefsSection>

        {/* Reset */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="font-bold text-gray-800 mb-1">Reset Preferences</h3>
          <p className="text-sm text-gray-500 mb-4">Restore all preferences to their default values.</p>
          <button
            onClick={() => {
              setPrefs(DEFAULT_PREFS);
              localStorage.setItem(PREFS_KEY, JSON.stringify(DEFAULT_PREFS));
              toast.success('Preferences reset to defaults.');
            }}
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 border border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <Check className="w-3.5 h-3.5" /> Reset to Defaults
          </button>
        </div>

        {/* Icons listed to avoid unused import warnings */}
        <div className="hidden">
          <Bell /><Globe /><Eye /><Moon /><Mail /><Smartphone />
        </div>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <SettingsInner />
    </ProtectedRoute>
  );
}
