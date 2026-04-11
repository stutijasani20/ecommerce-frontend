import type { OrderStatus } from '@/types/api';

const CONFIG: Record<OrderStatus, { label: string; classes: string }> = {
  pending:    { label: 'Pending',    classes: 'bg-amber-50  text-amber-700  border-amber-200'  },
  processing: { label: 'Processing', classes: 'bg-blue-50   text-blue-700   border-blue-200'   },
  shipped:    { label: 'Shipped',    classes: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  delivered:  { label: 'Delivered',  classes: 'bg-green-50  text-green-700  border-green-200'  },
  cancelled:  { label: 'Cancelled',  classes: 'bg-red-50    text-red-600    border-red-200'    },
};

export default function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const { label, classes } = CONFIG[status] ?? CONFIG.pending;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${classes}`}>
      {label}
    </span>
  );
}
