'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Shield, Lock, Eye, EyeOff, Loader2, AlertTriangle, CheckCircle2, Monitor, Smartphone } from 'lucide-react';
import { toast } from 'sonner';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import apiClient from '@/lib/axios';

const schema = z
  .object({
    current_password: z.string().min(1, 'Current password is required'),
    new_password: z.string().min(8, 'Password must be at least 8 characters'),
    confirm_password: z.string(),
  })
  .refine((d) => d.new_password === d.confirm_password, {
    message: 'Passwords do not match',
    path: ['confirm_password'],
  });

type FormValues = z.infer<typeof schema>;

const sessions = [
  { device: 'Chrome on Windows', location: 'Gujarat, India', lastActive: 'Active now', icon: Monitor, current: true },
  { device: 'Safari on iPhone', location: 'Gujarat, India', lastActive: '2 days ago', icon: Smartphone, current: false },
];

const inputCls = (err?: string) =>
  `w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-all focus:ring-2 focus:ring-offset-0 ${
    err ? 'border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-[#1a365d] focus:ring-[#1a365d]/10'
  }`;

function SecurityInner() {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const newPass = watch('new_password') ?? '';

  const strengthChecks = [
    { label: 'At least 8 characters', pass: newPass.length >= 8 },
    { label: 'Contains uppercase letter', pass: /[A-Z]/.test(newPass) },
    { label: 'Contains number', pass: /[0-9]/.test(newPass) },
    { label: 'Contains special character', pass: /[^A-Za-z0-9]/.test(newPass) },
  ];
  const strengthScore = strengthChecks.filter((c) => c.pass).length;
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strengthScore];
  const strengthColor = ['', 'bg-red-400', 'bg-amber-400', 'bg-blue-400', 'bg-green-500'][strengthScore];

  async function onSubmit(data: FormValues) {
    try {
      await apiClient.patch('/users/me/password', {
        current_password: data.current_password,
        new_password: data.new_password,
      });
      toast.success('Password changed successfully!');
      reset();
    } catch {
      toast.error('Failed to change password. Please check your current password and try again.');
    }
  }

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <div className="bg-[#1a365d] text-white py-10">
        <div className="container mx-auto px-4 lg:px-8">
          <span className="text-[#c5a059] text-xs font-bold uppercase tracking-widest block mb-1">Account</span>
          <h1 className="text-3xl font-extrabold font-['Playfair_Display']">Security</h1>
          <p className="text-gray-400 text-sm mt-1">Manage your password and account security.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-8 max-w-2xl space-y-6">

        {/* Security overview */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Security Status</h3>
              <p className="text-xs text-green-600 font-semibold">Your account looks secure</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Password', status: 'Set', ok: true },
              { label: 'Email Verified', status: 'Verified', ok: true },
              { label: 'Two-Factor Auth', status: 'Not enabled', ok: false },
              { label: 'Active Sessions', status: `${sessions.length} devices`, ok: true },
            ].map(({ label, status, ok }) => (
              <div key={label} className="flex items-center gap-2 p-3 rounded-xl bg-gray-50 border border-gray-100">
                {ok
                  ? <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                  : <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                }
                <div>
                  <p className="text-xs font-bold text-gray-700">{label}</p>
                  <p className={`text-xs ${ok ? 'text-green-600' : 'text-amber-500'}`}>{status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Change password */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
            <Lock className="w-4 h-4 text-gray-400" />
            <h3 className="font-bold text-gray-800">Change Password</h3>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4" noValidate>
            {/* Current password */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">Current Password</label>
              <div className="relative">
                <input
                  type={showCurrent ? 'text' : 'password'}
                  {...register('current_password')}
                  className={`${inputCls(errors.current_password?.message)} pr-10`}
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowCurrent((v) => !v)} className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 hover:text-gray-600">
                  {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.current_password && <p className="text-xs text-red-600">{errors.current_password.message}</p>}
            </div>

            {/* New password */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">New Password</label>
              <div className="relative">
                <input
                  type={showNew ? 'text' : 'password'}
                  {...register('new_password')}
                  className={`${inputCls(errors.new_password?.message)} pr-10`}
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowNew((v) => !v)} className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 hover:text-gray-600">
                  {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.new_password && <p className="text-xs text-red-600">{errors.new_password.message}</p>}

              {/* Strength meter */}
              {newPass.length > 0 && (
                <div className="space-y-2 mt-1">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all ${strengthColor}`} style={{ width: `${(strengthScore / 4) * 100}%` }} />
                    </div>
                    <span className={`text-xs font-bold ${['', 'text-red-500', 'text-amber-500', 'text-blue-500', 'text-green-600'][strengthScore]}`}>{strengthLabel}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {strengthChecks.map(({ label, pass }) => (
                      <div key={label} className={`flex items-center gap-1 text-xs ${pass ? 'text-green-600' : 'text-gray-400'}`}>
                        <CheckCircle2 className={`w-3 h-3 ${pass ? 'text-green-500' : 'text-gray-300'}`} />
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Confirm password */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">Confirm New Password</label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  {...register('confirm_password')}
                  className={`${inputCls(errors.confirm_password?.message)} pr-10`}
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowConfirm((v) => !v)} className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 hover:text-gray-600">
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.confirm_password && <p className="text-xs text-red-600">{errors.confirm_password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 bg-[#1a365d] text-white font-bold px-6 py-2.5 rounded-xl text-sm hover:bg-[#1e3f70] disabled:opacity-60 transition-colors"
            >
              {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              Update Password
            </button>
          </form>
        </div>

        {/* Active sessions */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">Active Sessions</h3>
            <p className="text-xs text-gray-400 mt-0.5">Devices currently signed in to your account.</p>
          </div>
          <div className="divide-y divide-gray-50">
            {sessions.map(({ device, location, lastActive, icon: Icon, current }) => (
              <div key={device} className="flex items-center gap-4 px-6 py-4">
                <div className="w-9 h-9 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-gray-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-gray-900">{device}</p>
                    {current && <span className="text-[10px] font-bold bg-green-50 text-green-700 px-1.5 py-0.5 rounded-full">Current</span>}
                  </div>
                  <p className="text-xs text-gray-400">{location} · {lastActive}</p>
                </div>
                {!current && (
                  <button
                    onClick={() => toast.success('Session revoked.')}
                    className="text-xs font-semibold text-red-500 hover:text-red-700 border border-red-200 hover:border-red-300 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Revoke
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default function SecurityPage() {
  return (
    <ProtectedRoute>
      <SecurityInner />
    </ProtectedRoute>
  );
}
