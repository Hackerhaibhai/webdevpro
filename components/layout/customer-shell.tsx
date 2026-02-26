'use client';

import Link from 'next/link';
import { Home, Layers, ShoppingCart, ClipboardList, UserRound, MapPin } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { ThemeToggle } from '@/components/shared/theme-toggle';

export function CustomerShell({ children }: { children: React.ReactNode }) {
  const count = useCartStore((s) => s.cart.reduce((acc, item) => acc + item.qty, 0));

  return (
    <div className="mx-auto min-h-screen max-w-6xl pb-20">
      <header className="sticky top-0 z-20 flex items-center gap-3 bg-white/90 p-4 backdrop-blur dark:bg-slate-950/90">
        <div className="text-xl font-bold text-brand">ZappoCart</div>
        <div className="hidden items-center gap-1 rounded-lg border px-2 py-1 text-xs md:flex"><MapPin size={14} /> Indiranagar</div>
        <input placeholder="Search products, stores..." className="flex-1 rounded-lg border px-3 py-2" />
        <ThemeToggle />
        <Link href="/preview" className="hidden rounded-lg border px-3 py-2 text-sm md:block">Preview</Link>
        <Link href="/cart" className="rounded-lg border px-3 py-2">Cart ({count})</Link>
      </header>
      <main className="p-4">{children}</main>
      <nav className="fixed bottom-0 left-0 right-0 border-t bg-white px-4 py-2 dark:bg-slate-900">
        <div className="mx-auto grid max-w-6xl grid-cols-5 text-xs">
          <NavItem href="/" label="Home" icon={<Home size={18} />} />
          <NavItem href="/categories" label="Categories" icon={<Layers size={18} />} />
          <NavItem href="/cart" label="Cart" icon={<ShoppingCart size={18} />} />
          <NavItem href="/orders" label="Orders" icon={<ClipboardList size={18} />} />
          <NavItem href="/profile" label="Profile" icon={<UserRound size={18} />} />
        </div>
      </nav>
    </div>
  );
}

function NavItem({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <Link href={href} className="flex flex-col items-center gap-1 py-1">
      {icon}
      <span>{label}</span>
    </Link>
  );
}
