'use client';

import { useState, Suspense } from 'react';
import { Loader2, Search, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { ordersApi } from '@/lib/api';
import OrderStatusBadge from '@/components/admin/OrderStatusBadge';
import type { Order, OrderStatus } from '@/types/api';

function OrdersInner() {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  async function handleSearch(e: React.SyntheticEvent) {
    e.preventDefault();
    if (!orderId.trim()) return;
    setLoading(true);
    setError(null);
    setOrder(null);
    try {
      const res = await ordersApi.getOne(orderId.trim());
      setOrder(res.data);
    } catch {
      setError('Order not found. Please check the ID and try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(status: OrderStatus) {
    if (!order) return;
    setUpdatingStatus(true);
    try {
      await ordersApi.updateStatus(order.id, status);
      setOrder((prev) => prev ? { ...prev, status } : prev);
      toast.success(`Order status updated to "${status}".`);
    } catch {
      toast.error('Failed to update order status. Please try again.');
    } finally {
      setUpdatingStatus(false);
    }
  }

  const statusSelectCls =
    'text-sm font-semibold rounded-lg border border-gray-200 px-3 py-2 outline-none focus:border-[#1a365d] focus:ring-1 focus:ring-[#1a365d]/20 bg-white cursor-pointer disabled:opacity-60';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold font-['Playfair_Display'] text-[#1a365d]">Orders</h1>
        <p className="text-gray-500 text-sm mt-0.5">Look up an order by its ID to view details and update status.</p>
      </div>

      {/* Search form */}
      <form onSubmit={handleSearch} className="flex gap-3 max-w-xl">
        <input
          type="text"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="Enter order ID…"
          className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#1a365d] focus:ring-2 focus:ring-[#1a365d]/10"
        />
        <button
          type="submit"
          disabled={loading || !orderId.trim()}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#1a365d] text-white text-sm font-bold rounded-xl hover:bg-[#1e3f70] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          Look up
        </button>
      </form>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 max-w-xl">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Order card */}
      {order && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm max-w-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <div>
              <p className="text-xs text-gray-400 font-mono">Order #{order.id}</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {new Date(order.created_at).toLocaleDateString('en-IN', {
                  day: '2-digit', month: 'short', year: 'numeric',
                })}
              </p>
            </div>
            <OrderStatusBadge status={order.status} />
          </div>

          {/* Items */}
          {order.items && order.items.length > 0 && (
            <div className="divide-y divide-gray-50">
              {order.items.map((item) => (
                <div key={item.id} className="px-6 py-3 flex justify-between text-sm">
                  <span className="text-gray-700">{item.product_id} × {item.quantity}</span>
                  <span className="font-bold text-[#1a365d]">₹{item.unit_price.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          )}

          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-sm font-bold text-gray-800">
              Total: ₹{order.total.toLocaleString('en-IN')}
            </span>
            <div className="flex items-center gap-2">
              {updatingStatus && <Loader2 className="w-4 h-4 animate-spin text-gray-400" />}
              <select
                value={order.status}
                disabled={updatingStatus}
                onChange={(e) => handleStatusChange(e.target.value as OrderStatus)}
                className={statusSelectCls}
              >
                {(['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as OrderStatus[]).map((s) => (
                  <option key={s} value={s} className="capitalize">{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminOrdersPage() {
  return (
    <Suspense fallback={<div className="flex justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-[#1a365d]" /></div>}>
      <OrdersInner />
    </Suspense>
  );
}
