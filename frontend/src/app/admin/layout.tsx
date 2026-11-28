'use client';

import { useAuth } from '@/context/AuthContext';
import AdminSidebar from '@/components/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-10 text-center text-charcoal-300">Loading...</div>;

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="p-20 text-center">
        <h1 className="text-2xl font-serif text-gold-500 mb-2">Access Denied</h1>
        <p className="text-charcoal-300">This area is for administrators only.</p>
      </div>
    );
  }

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1 p-8">{children}</div>
    </div>
  );
}
