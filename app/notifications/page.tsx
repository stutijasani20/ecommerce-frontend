'use client';

import { useState } from 'react';
import { Bell, Package, Tag, ShieldCheck, Info, CheckCheck, Trash2 } from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

type NotifType = 'order' | 'promo' | 'security' | 'info';

interface Notification {
  id: string;
  type: NotifType;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    type: 'order',
    title: 'Order Update',
    message: 'Your order #ORD-001 has been shipped and is on its way!',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    type: 'promo',
    title: 'Special Offer',
    message: 'Get 10% off on all fridge stands this weekend. Use code FRIDGE10.',
    time: '1 day ago',
    read: false,
  },
  {
    id: '3',
    type: 'security',
    title: 'New Login Detected',
    message: 'A new login was detected from Chrome on Windows. If this wasn\'t you, secure your account.',
    time: '2 days ago',
    read: true,
  },
  {
    id: '4',
    type: 'info',
    title: 'Welcome to Giriraj Marketing!',
    message: 'Your account is ready. Start browsing our catalogue of home and kitchen utility products.',
    time: '3 days ago',
    read: true,
  },
  {
    id: '5',
    type: 'promo',
    title: 'New Products Added',
    message: 'We\'ve just added 12 new kitchenware items to our catalogue. Check them out!',
    time: '5 days ago',
    read: true,
  },
];

const iconMap: Record<NotifType, React.ElementType> = {
  order: Package,
  promo: Tag,
  security: ShieldCheck,
  info: Info,
};

const colorMap: Record<NotifType, string> = {
  order: 'bg-blue-50 text-blue-600',
  promo: 'bg-amber-50 text-amber-600',
  security: 'bg-green-50 text-green-600',
  info: 'bg-indigo-50 text-indigo-600',
};

function NotificationsInner() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const unreadCount = notifications.filter((n) => !n.read).length;

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function markRead(id: string) {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  }

  function deleteNotif(id: string) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  const visible = filter === 'unread' ? notifications.filter((n) => !n.read) : notifications;

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <div className="bg-[#1a365d] text-white py-10">
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          <div>
            <span className="text-[#c5a059] text-xs font-bold uppercase tracking-widest block mb-1">Account</span>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold font-['Playfair_Display']">Notifications</h1>
              {unreadCount > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{unreadCount}</span>
              )}
            </div>
            <p className="text-gray-400 text-sm mt-1">{unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}</p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="flex items-center gap-1.5 text-xs font-semibold text-gray-300 hover:text-white border border-white/20 hover:border-white/40 px-3 py-2 rounded-lg transition-colors"
            >
              <CheckCheck className="w-3.5 h-3.5" /> Mark all read
            </button>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-6 max-w-2xl space-y-4">
        {/* Filter tabs */}
        <div className="flex gap-2">
          {(['all', 'unread'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all capitalize ${
                filter === f
                  ? 'bg-[#1a365d] text-white border-[#1a365d]'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#1a365d] hover:text-[#1a365d]'
              }`}
            >
              {f === 'unread' ? `Unread (${unreadCount})` : 'All'}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="flex flex-col items-center py-20 gap-3 text-center bg-white rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-14 h-14 bg-violet-50 rounded-2xl flex items-center justify-center">
              <Bell className="w-7 h-7 text-violet-300" />
            </div>
            <p className="font-bold text-gray-700">No notifications</p>
            <p className="text-sm text-gray-400">{filter === 'unread' ? 'You\'re all caught up!' : 'Nothing to show here yet.'}</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden divide-y divide-gray-50">
            {visible.map((notif) => {
              const Icon = iconMap[notif.type];
              const colors = colorMap[notif.type];
              return (
                <div
                  key={notif.id}
                  onClick={() => markRead(notif.id)}
                  className={`flex items-start gap-4 px-5 py-4 cursor-pointer hover:bg-gray-50/60 transition-colors group ${!notif.read ? 'bg-blue-50/30' : ''}`}
                >
                  <div className={`w-9 h-9 ${colors.split(' ')[0]} rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <Icon className={`w-4 h-4 ${colors.split(' ')[1]}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-gray-900">{notif.title}</p>
                      {!notif.read && <span className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{notif.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteNotif(notif.id); }}
                    className="p-1 rounded text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all flex-shrink-0"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function NotificationsPage() {
  return (
    <ProtectedRoute>
      <NotificationsInner />
    </ProtectedRoute>
  );
}
