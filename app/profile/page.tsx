'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Mail, CheckCircle2, ShieldCheck, Loader2, Pencil, X } from 'lucide-react';
import { toast } from 'sonner';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuthStore } from '@/store/authStore';
import apiClient from '@/lib/axios';

const schema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
});
type FormValues = z.infer<typeof schema>;

function ProfileInner() {
  const { user, setUser } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { full_name: user?.full_name ?? '' },
  });

  async function onSubmit(data: FormValues) {
    setSaving(true);
    try {
      await apiClient.patch('/users/me', { full_name: data.full_name });
      if (user) setUser({ ...user, full_name: data.full_name });
      toast.success('Profile updated successfully!');
      setEditing(false);
    } catch {
      toast.error('Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  function cancelEdit() {
    reset({ full_name: user?.full_name ?? '' });
    setEditing(false);
  }

  const initials = user?.full_name
    ? user.full_name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <div className="bg-[#1a365d] text-white py-10">
        <div className="container mx-auto px-4 lg:px-8">
          <span className="text-[#c5a059] text-xs font-bold uppercase tracking-widest block mb-1">Account</span>
          <h1 className="text-3xl font-extrabold font-['Playfair_Display']">My Profile</h1>
          <p className="text-gray-400 text-sm mt-1">Manage your personal details.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-8 max-w-2xl space-y-6">

        {/* Avatar card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-[#1a365d] flex items-center justify-center text-white text-2xl font-extrabold font-['Playfair_Display'] flex-shrink-0">
            {initials}
          </div>
          <div>
            <h2 className="text-xl font-extrabold font-['Playfair_Display'] text-[#1a365d]">{user?.full_name || 'No name set'}</h2>
            <p className="text-gray-500 text-sm">{user?.email}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${user?.is_active ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
                {user?.is_active ? 'Active' : 'Inactive'}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                {user?.is_admin ? 'Admin' : 'Customer'}
              </span>
            </div>
          </div>
        </div>

        {/* Profile info card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">Personal Information</h3>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="flex items-center gap-1.5 text-sm font-semibold text-[#1a365d] hover:text-[#c5a059] transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" /> Edit
              </button>
            )}
          </div>

          {editing ? (
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-gray-700">Full Name</label>
                <input
                  {...register('full_name')}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-all focus:ring-2 focus:ring-offset-0 ${
                    errors.full_name ? 'border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-[#1a365d] focus:ring-[#1a365d]/10'
                  }`}
                />
                {errors.full_name && <p className="text-xs text-red-600">{errors.full_name.message}</p>}
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 bg-[#1a365d] text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-[#1e3f70] disabled:opacity-60 transition-colors"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Save Changes
                </button>
                <button type="button" onClick={cancelEdit} className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-gray-700 px-3">
                  <X className="w-3.5 h-3.5" /> Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="divide-y divide-gray-50">
              {[
                { icon: User, label: 'Full Name', value: user?.full_name || '—' },
                { icon: Mail, label: 'Email Address', value: user?.email ?? '—' },
                { icon: CheckCircle2, label: 'Account Status', value: user?.is_active ? 'Active' : 'Inactive' },
                { icon: ShieldCheck, label: 'Account Role', value: user?.is_admin ? 'Administrator' : 'Customer' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 px-6 py-4">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400 font-medium">{label}</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Danger zone */}
        <div className="bg-white rounded-2xl border border-red-100 shadow-sm p-6">
          <h3 className="font-bold text-red-600 mb-1">Danger Zone</h3>
          <p className="text-sm text-gray-500 mb-4">Irreversible actions for your account.</p>
          <button
            type="button"
            className="text-sm font-semibold text-red-600 border border-red-200 px-4 py-2 rounded-xl hover:bg-red-50 transition-colors"
            onClick={() => toast.error('Please contact support to delete your account.')}
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileInner />
    </ProtectedRoute>
  );
}
