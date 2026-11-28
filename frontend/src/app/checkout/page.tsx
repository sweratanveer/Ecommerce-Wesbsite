'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useCart } from '@/context/CartContext';

export default function CheckoutPage() {
  const { cart, refreshCart } = useCart();
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    postalCode: '',
    country: '',
  });

  const [loading, setLoading] = useState(false);

  const subtotal =
    cart?.items?.reduce(
      (sum, i) => sum + Number(i.product.price) * i.quantity,
      0
    ) || 0;

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const addressRes = await api.post('/users/me/addresses', form);

      await api.post('/orders', {
        addressId: addressRes.data.id,
      });

      await refreshCart();

      router.push('/orders');
    } catch (err) {
      console.error(err);
      alert('Something went wrong placing your order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-10">
      {/* Heading */}
      <h1 className="text-2xl font-serif text-charcoal-50 mb-6">
        Checkout
      </h1>

      {/* Address Form */}
      <div className="space-y-3">
        {(
          [
            'fullName',
            'phone',
            'street',
            'city',
            'postalCode',
            'country',
          ] as const
        ).map((field) => (
          <input
            key={field}
            type="text"
            placeholder={field}
            value={form[field]}
            onChange={(e) =>
              setForm({
                ...form,
                [field]: e.target.value,
              })
            }
            className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 w-full text-charcoal-100"
          />
        ))}
      </div>

      {/* Total */}
      <p className="text-xl font-semibold text-gold-500 mt-6">
        Total: ₨{subtotal.toLocaleString('en-PK')}
      </p>

      {/* Place Order */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="btn-gold w-full mt-4"
      >
        {loading ? 'Placing Order...' : 'Place Order (Cash on Delivery)'}
      </button>
    </div>
  );
}