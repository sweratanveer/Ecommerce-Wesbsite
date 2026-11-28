'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await register(form.name, form.email, form.password, form.phone);
      router.push('/');
    } catch {
      setError('Registration failed. Email may already be in use.');
    }
  };

  return (
    <div className="max-w-sm mx-auto px-4 py-16">
      <h1 className="text-2xl font-serif text-charcoal-50 mb-6 text-center">Create Account</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 w-full text-charcoal-100" required />
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 w-full text-charcoal-100" required />
        <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 w-full text-charcoal-100" required />
        <input placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 w-full text-charcoal-100" />
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button className="btn-gold w-full">Register</button>
      </form>
      <p className="text-sm text-center text-charcoal-300 mt-4">
        Already have an account?{' '}
        <Link href="/login" className="text-gold-500 hover:underline">Login</Link>
      </p>
    </div>
  );
}
