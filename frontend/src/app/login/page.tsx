'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      router.push('/');
    } catch {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="max-w-sm mx-auto px-4 py-16">
      <h1 className="text-2xl font-serif text-charcoal-50 mb-6 text-center">Login</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
          className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 w-full text-charcoal-100" required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
          className="bg-charcoal-800 border border-charcoal-600 rounded px-3 py-2 w-full text-charcoal-100" required />
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button className="btn-gold w-full">Login</button>
      </form>
      <p className="text-sm text-center text-charcoal-300 mt-4">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="text-gold-500 hover:underline">Register</Link>
      </p>
    </div>
  );
}
