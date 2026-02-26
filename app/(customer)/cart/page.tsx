'use client';

import Link from 'next/link';
import { useCartStore } from '@/store/cart-store';
import { EmptyState } from '@/components/shared/empty-state';

export default function CartPage() {
  const { cart, updateQty, remove } = useCartStore();
  const grouped = cart.reduce<Record<string, typeof cart>>((acc, item) => {
    acc[item.vendorId] ??= [];
    acc[item.vendorId].push(item);
    return acc;
  }, {});
  const total = cart.reduce((a, i) => a + i.qty * i.price, 0);

  if (!cart.length) {
    return <EmptyState title="Your cart is empty" description="Add items from restaurants, kirana, or grocery stores to continue." />;
  }

  return (
    <div className="space-y-4">
      {Object.entries(grouped).map(([vendor, items]) => (
        <div key={vendor} className="card">
          <h3 className="mb-2 font-bold">Vendor: {vendor}</h3>
          {items.map((item) => (
            <div key={item.productId} className="mb-2 flex items-center justify-between">
              <span>{item.name}</span>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQty(item.productId, item.qty - 1)} className="rounded border px-2">-</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.productId, item.qty + 1)} className="rounded border px-2">+</button>
                <button onClick={() => remove(item.productId)} className="text-red-500">Remove</button>
              </div>
            </div>
          ))}
        </div>
      ))}
      <div className="card flex items-center justify-between">
        <strong>Total: ₹{total}</strong>
        <Link href="/checkout" className="rounded bg-brand px-4 py-2 text-white">Checkout</Link>
      </div>
    </div>
  );
}
