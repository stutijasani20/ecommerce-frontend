'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Package, MapPin, Calendar, Hash } from 'lucide-react';
import { ordersApi } from '@/lib/api';
import OrderStatusBadge from '@/components/admin/OrderStatusBadge';
import type { Order, OrderStatus } from '@/types/api';

const ALL_STATUSES: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

// Visual status timeline
const TIMELINE: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered'];

export default function AdminOrderDetailPage() {
  const { id } = useParams<{ id: string }>();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);
  const [updateError, setUpdateError] = useState<string | null>(null);

  useEffect(() => {
    ordersApi.getOne(id)
      .then(({ data }) => setOrder(data))
      .catch((err: Error) => setLoadError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleStatusChange(status: OrderStatus) {
    if (!order || status === order.status) return;
    setUpdating(true);
    setUpdateError(null);
    try {
      const { data } = await ordersApi.updateStatus(order.id, status);
      setOrder(data);
    } catch (err: unknown) {
      setUpdateError(err instanceof Error ? err.message : 'Status update failed.');
    } finally {
      setUpdating(false);
    }
  }

  if (loading) {
    return <div className="flex justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-[#1a365d]" /></div>;
  }

  if (loadError || !order) {
    return (
      <div className="text-center py-20">
        <p className="text-red-600 font-medium mb-4">{loadError ?? 'Order not found.'}</p>
        <Link href="/admin/orders" className="text-sm font-semibold text-[#1a365d] hover:underline">← Back to Orders</Link>
      </div>
    );
  }

  const timelineIdx = TIMELINE.indexOf(order.status);

  return (
    <div className="max-w-3xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/admin/orders" className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-extrabold font-['Playfair_Display'] text-[#1a365d]">Order Detail</h1>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="text-gray-400 text-xs mt-0.5 font-mono">#{order.id}</p>
        </div>
      </div>

      {/* Status timeline */}
      {order.status !== 'cancelled' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-sm font-bold text-gray-700 mb-5">Shipment Progress</h2>
          <div className="flex items-center gap-0">
            {TIMELINE.map((s, idx) => {
              const done = timelineIdx >= idx;
              const active = timelineIdx === idx;
              return (
                <div key={s} className="flex-1 flex flex-col items-center gap-2">
                  <div className="flex items-center w-full">
                    {idx > 0 && <div className={`flex-1 h-1 ${done ? 'bg-[#1a365d]' : 'bg-gray-100'}`} />}
                    <button
                      onClick={() => handleStatusChange(s)}
                      disabled={updating}
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${
                        done
                          ? active
                            ? 'bg-[#1a365d] border-[#1a365d] ring-4 ring-[#1a365d]/15'
                            : 'bg-[#1a365d] border-[#1a365d]'
                          : 'bg-white border-gray-200 hover:border-[#1a365d]'
                      } disabled:cursor-not-allowed`}
                      title={`Set to ${s}`}
                    >
                      {done && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
                    </button>
                    {idx < TIMELINE.length - 1 && <div className={`flex-1 h-1 ${timelineIdx > idx ? 'bg-[#1a365d]' : 'bg-gray-100'}`} />}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wide capitalize ${done ? 'text-[#1a365d]' : 'text-gray-400'}`}>
                    {s}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Status update panel */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-sm font-bold text-gray-700 mb-4">Update Status</h2>
        {updateError && (
          <p className="text-sm text-red-600 mb-3 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{updateError}</p>
        )}
        <div className="flex flex-wrap gap-2">
          {ALL_STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => handleStatusChange(s)}
              disabled={updating || s === order.status}
              className={`px-4 py-2 rounded-xl text-xs font-bold border capitalize transition-all disabled:cursor-not-allowed ${
                s === order.status
                  ? 'bg-[#1a365d] text-white border-[#1a365d]'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#1a365d] hover:text-[#1a365d] disabled:opacity-50'
              }`}
            >
              {updating && s !== order.status ? s : s}
            </button>
          ))}
          {updating && <Loader2 className="w-4 h-4 animate-spin text-gray-400 self-center ml-2" />}
        </div>
      </div>

      {/* Order meta */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: Hash, label: 'Order ID', value: order.id.slice(0, 12) + '…' },
          { icon: Calendar, label: 'Placed On', value: new Date(order.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }) },
          { icon: MapPin, label: 'Shipping Address', value: order.shipping_address },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-start gap-3">
            <div className="w-9 h-9 bg-gray-50 rounded-xl flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-[#1a365d]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-400 font-medium">{label}</p>
              <p className="text-sm font-semibold text-gray-800 break-words">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Order items */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800">Items ({order.items?.length ?? 0})</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {(order.items ?? []).map((item) => (
            <div key={item.id} className="flex items-center gap-4 px-6 py-4">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center shrink-0">
                <Package className="w-5 h-5 text-gray-300" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 truncate">
                  {item.product?.name ?? item.product_id}
                </p>
                <p className="text-xs text-gray-400">
                  ₹{item.unit_price.toLocaleString('en-IN')} × {item.quantity}
                </p>
              </div>
              <span className="text-sm font-bold text-[#1a365d] shrink-0">
                ₹{(item.unit_price * item.quantity).toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex justify-between items-center">
          <span className="text-sm font-bold text-gray-700">Total</span>
          <span className="text-xl font-extrabold font-['Playfair_Display'] text-[#1a365d]">
            ₹{order.total.toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </div>
  );
}
