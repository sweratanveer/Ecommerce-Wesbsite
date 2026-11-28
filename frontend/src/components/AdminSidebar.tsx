'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/products', label: 'Products' },
  { href: '/admin/orders', label: 'Orders' },
  { href: '/admin/customers', label: 'Customers' },
  { href: '/admin/coupons', label: 'Coupons' },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 border-r border-charcoal-700 bg-charcoal-800 min-h-[calc(100vh-72px)] py-8 px-4">
      <h2 className="text-gold-500 font-serif text-lg mb-6 px-2">Admin Panel</h2>
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`px-3 py-2 rounded text-sm transition ${
              pathname === link.href
                ? 'bg-gold-500 text-black font-medium'
                : 'text-charcoal-200 hover:bg-charcoal-700 hover:text-gold-500'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
