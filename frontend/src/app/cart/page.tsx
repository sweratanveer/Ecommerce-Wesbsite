'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { cart, updateItem, removeItem } = useCart();

  const subtotal =
    cart?.items?.reduce(
      (sum, i) => sum + Number(i.product.price) * i.quantity,
      0
    ) || 0;

  if (!cart || cart.items.length === 0) {
    return (
      <div className="p-10 text-center text-charcoal-300">
        Your cart is empty.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-serif text-charcoal-50 mb-6">
        Shopping Cart
      </h1>

      {cart.items.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between border-b border-charcoal-700 py-4"
        >
          <div>
            <p className="font-medium text-charcoal-100">
              {item.product.name}
            </p>

            <p className="text-sm text-charcoal-400">
              ₨{Number(item.product.price).toLocaleString('en-PK')} each
            </p>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) =>
                updateItem(item.id, Number(e.target.value))
              }
              className="bg-charcoal-800 border border-charcoal-600 rounded w-16 px-2 py-1 text-charcoal-100"
            />

            <button
              onClick={() => removeItem(item.id)}
              className="text-red-400 text-sm"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="flex justify-between items-center mt-6">
        <p className="text-xl font-semibold text-gold-500">
          Subtotal: ₨{subtotal.toLocaleString('en-PK')}
        </p>

        <Link href="/checkout" className="btn-gold">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}