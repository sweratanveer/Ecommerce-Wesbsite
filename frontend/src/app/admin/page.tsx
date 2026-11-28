'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import StatCard from '@/components/StatCard';
import { Order } from '@/types';

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [productCount, setProductCount] = useState(0);
  const [customerCount, setCustomerCount] = useState(0);

  useEffect(() => {
    api.get('/orders').then((res) => setOrders(res.data)).catch(() => setOrders([]));
    api.get('/products').then((res) => setProductCount(res.data.length)).catch(() => setProductCount(0));
    api.get('/users').then((res) => setCustomerCount(res.data.length)).catch(() => setCustomerCount(0));
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total), 0);
  const pendingOrders = orders.filter((o) => o.status === 'PENDING').length;
  const deliveredOrders = orders.filter((o) => o.status === 'DELIVERED').length;

  return (
    <div>
      <h1 className="text-2xl font-serif text-charcoal-50 mb-6">Dashboard Overview</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <StatCard label="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} icon="💰" />
        <StatCard label="Total Orders" value={orders.length} icon="📦" />
        <StatCard label="Total Products" value={productCount} icon="🛍️" />
        <StatCard label="Total Customers" value={customerCount} icon="👤" />
        <StatCard label="Pending Orders" value={pendingOrders} icon="⏳" />
        <StatCard label="Delivered Orders" value={deliveredOrders} icon="✅" />
      </div>

      <div className="card-dark p-5">
        <h2 className="text-gold-500 font-serif text-lg mb-4">Recent Orders</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-charcoal-300 text-left border-b border-charcoal-600">
              <th className="pb-2">Order ID</th>
              <th className="pb-2">Total</th>
              <th className="pb-2">Status</th>
              <th className="pb-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.slice(0, 6).map((o) => (
              <tr key={o.id} className="border-b border-charcoal-700 text-charcoal-100">
                <td className="py-2">#{o.id.slice(0, 8)}</td>
                <td className="py-2">${o.total}</td>
                <td className="py-2">
                  <span className="bg-charcoal-700 text-gold-500 px-2 py-1 rounded text-xs">{o.status}</span>
                </td>
                <td className="py-2">{new Date(o.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
