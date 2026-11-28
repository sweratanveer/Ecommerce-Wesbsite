'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Product } from '@/types';
import ImageBox from '@/components/ImageBox';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [imageUrls, setImageUrls] = useState<string[]>(['']);
  const [form, setForm] = useState({
    name: '', slug: '', description: '', price: '', discountPrice: '', stock: '', categoryId: '',
  });

  const fetchProducts = () => api.get('/products').then((res) => setProducts(res.data)).catch(() => setProducts([]));

  useEffect(() => { fetchProducts(); }, []);

  const handleImageChange = (index: number, value: string) => {
    const updated = [...imageUrls];
    updated[index] = value;
    setImageUrls(updated);
  };

  const addImageField = () => setImageUrls([...imageUrls, '']);
  const removeImageField = (index: number) => setImageUrls(imageUrls.filter((_, i) => i !== index));

  const handleCreate = async () => {
    await api.post('/products', {
      ...form,
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
      stock: Number(form.stock),
      images: imageUrls.filter((url) => url.trim() !== ''),
    });
    setShowForm(false);
    setImageUrls(['']);
    setForm({ name: '', slug: '', description: '', price: '', discountPrice: '', stock: '', categoryId: '' });
    fetchProducts();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    await api.delete(`/products/${id}`);
    fetchProducts();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-serif text-charcoal-50">Products</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-gold text-sm">
          {showForm ? 'Cancel' : '+ Add Product'}
        </button>
      </div>

      {showForm && (
        <div className="card-dark p-5 mb-8 grid md:grid-cols-2 gap-3">
          <input placeholder="Name" className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 text-sm text-charcoal-100"
            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Slug (e.g. black-oud-50ml)" className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 text-sm text-charcoal-100"
            value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          <input placeholder="Price" className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 text-sm text-charcoal-100"
            value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input placeholder="Discount Price (optional)" className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 text-sm text-charcoal-100"
            value={form.discountPrice} onChange={(e) => setForm({ ...form, discountPrice: e.target.value })} />
          <input placeholder="Stock" className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 text-sm text-charcoal-100"
            value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          <input placeholder="Category ID" className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 text-sm text-charcoal-100"
            value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} />
          <textarea placeholder="Description" className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 text-sm text-charcoal-100 md:col-span-2"
            value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

          <div className="md:col-span-2">
            <p className="text-gold-500 text-sm mb-2">Product Images (paste URLs — first one becomes main image)</p>
            {imageUrls.map((url, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  placeholder={`Image URL ${index + 1}`}
                  className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 text-sm text-charcoal-100 flex-1"
                  value={url}
                  onChange={(e) => handleImageChange(index, e.target.value)}
                />
                {imageUrls.length > 1 && (
                  <button onClick={() => removeImageField(index)} className="text-red-400 text-xs px-2">Remove</button>
                )}
              </div>
            ))}
            <button onClick={addImageField} className="text-gold-500 text-xs hover:underline">+ Add another image</button>
          </div>

          <button onClick={handleCreate} className="btn-gold md:col-span-2">Save Product</button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {products.map((p) => (
          <div key={p.id} className="card-dark p-3">
            <ImageBox src={p.images?.[0]?.url} alt={p.name} />
            <p className="text-sm text-charcoal-100 mt-2 truncate">{p.name}</p>
            <p className="text-gold-500 text-sm">${p.price}</p>
            {p.images?.length > 1 && <p className="text-charcoal-400 text-xs">{p.images.length} images</p>}
            <button onClick={() => handleDelete(p.id)} className="text-red-400 text-xs mt-2">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
