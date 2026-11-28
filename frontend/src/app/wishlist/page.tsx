'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import { WishlistItem } from '@/types';
import ProductCard from '@/components/ProductCard';

export default function WishlistPage() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    try {
      setLoading(true);

      const response = await api.get('/wishlist');

      setItems(response.data?.items || []);
    } catch (error) {
      console.error('Wishlist error:', error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const remove = async (itemId: string) => {
    try {
      await api.delete(`/wishlist/items/${itemId}`);

      setItems((currentItems) =>
        currentItems.filter(
          (item) => item.id !== itemId
        )
      );
    } catch (error) {
      console.error('Remove wishlist error:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-serif text-charcoal-50">
            My Wishlist
          </h1>

          {!loading && items.length > 0 && (
            <p className="text-xs text-charcoal-400 mt-1">
              {items.length} saved product
              {items.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        <Link
          href="/products"
          className="text-xs text-gold-500 hover:text-gold-400 transition"
        >
          Continue Shopping →
        </Link>
      </div>

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse"
            >
              <div className="aspect-square rounded-xl bg-charcoal-800" />

              <div className="mt-3 h-4 bg-charcoal-800 rounded w-3/4" />

              <div className="mt-2 h-4 bg-charcoal-800 rounded w-1/3" />
            </div>
          ))}
        </div>
      )}

      {/* Wishlist Products */}
      {!loading && items.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item) => (
            <div key={item.id}>
              <ProductCard product={item.product} />

              <button
                type="button"
                onClick={() => remove(item.id)}
                className="text-red-400 text-xs mt-2 hover:text-red-300 transition"
              >
                Remove from wishlist
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && items.length === 0 && (
        <div className="text-center py-20">

          <div className="text-5xl text-charcoal-600 mb-4">
            ♡
          </div>

          <h2 className="text-lg text-charcoal-100 mb-2">
            Your wishlist is empty
          </h2>

          <p className="text-sm text-charcoal-400 mb-6">
            Save your favorite products here for later.
          </p>

          <Link
            href="/products"
            className="inline-block bg-gold-500 text-black px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gold-400 transition"
          >
            Explore Products
          </Link>

        </div>
      )}
    </div>
  );
}