'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';

interface Customer {
  id: string; name: string; email: string; role: string; createdAt: string;
}

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    api.get('/users').then((res) => setCustomers(res.data)).catch(() => setCustomers([]));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-serif text-charcoal-50 mb-6">Customers</h1>
      <div className="card-dark p-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-charcoal-300 text-left border-b border-charcoal-600">
              <th className="pb-2">Name</th>
              <th className="pb-2">Email</th>
              <th className="pb-2">Role</th>
              <th className="pb-2">Joined</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id} className="border-b border-charcoal-700 text-charcoal-100">
                <td className="py-3">{c.name}</td>
                <td className="py-3">{c.email}</td>
                <td className="py-3"><span className="bg-charcoal-700 text-gold-500 px-2 py-1 rounded text-xs">{c.role}</span></td>
                <td className="py-3">{new Date(c.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
