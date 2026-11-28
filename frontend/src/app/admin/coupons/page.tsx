'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';

interface Coupon {
  id: string; code: string; discountType: string; value: number; isActive: boolean;
}

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [form, setForm] = useState({ code: '', discountType: 'PERCENTAGE', value: '' });

  const fetchCoupons = () => api.get('/coupons').then((res) => setCoupons(res.data)).catch(() => setCoupons([]));

  useEffect(() => { fetchCoupons(); }, []);

  const handleCreate = async () => {
    await api.post('/coupons', { ...form, value: Number(form.value) });
    setForm({ code: '', discountType: 'PERCENTAGE', value: '' });
    fetchCoupons();
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/coupons/${id}`);
    fetchCoupons();
  };

  return (
    <div>
      <h1 className="text-2xl font-serif text-charcoal-50 mb-6">Coupons</h1>

      <div className="card-dark p-5 mb-6 flex gap-3 flex-wrap">
        <input placeholder="Code (e.g. WELCOME10)" className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 text-sm text-charcoal-100"
          value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
        <select className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 text-sm text-charcoal-100"
          value={form.discountType} onChange={(e) => setForm({ ...form, discountType: e.target.value })}>
          <option value="PERCENTAGE">Percentage</option>
          <option value="FIXED">Fixed</option>
        </select>
        <input placeholder="Value" className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 text-sm text-charcoal-100"
          value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} />
        <button onClick={handleCreate} className="btn-gold text-sm">Add Coupon</button>
      </div>

      <div className="card-dark p-5">
        {coupons.map((c) => (
          <div key={c.id} className="flex justify-between items-center border-b border-charcoal-700 py-3">
            <div>
              <p className="text-gold-500 font-medium">{c.code}</p>
              <p className="text-xs text-charcoal-300">
                {c.discountType === 'PERCENTAGE' ? `${c.value}% off` : `$${c.value} off`}
              </p>
            </div>
            <button onClick={() => handleDelete(c.id)} className="text-red-400 text-xs">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
