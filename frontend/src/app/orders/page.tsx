'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Order } from '@/types';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    api.get('/orders/my').then((res) => setOrders(res.data)).catch(() => setOrders([]));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-serif text-charcoal-50 mb-6">My Orders</h1>

      {orders.map((order) => (
        <div key={order.id} className="card-dark p-4 mb-4">
          <div className="flex justify-between mb-2">
            <p className="font-medium text-charcoal-100">Order #{order.id.slice(0, 8)}</p>
            <span className="text-xs bg-charcoal-700 text-gold-500 px-3 py-1 rounded-full">{order.status}</span>
          </div>
          <p className="text-sm text-charcoal-400">{new Date(order.createdAt).toLocaleDateString()}</p>
          <ul className="text-sm mt-2 text-charcoal-200">
            {order.items.map((item) => (
              <li key={item.id}>{item.product.name} × {item.quantity} — ${item.price}</li>
            ))}
          </ul>
          <p className="font-semibold text-gold-500 mt-2">Total: ${order.total}</p>
        </div>
      ))}

      {orders.length === 0 && <p className="text-charcoal-400 text-sm">No orders yet.</p>}
    </div>
  );
}
