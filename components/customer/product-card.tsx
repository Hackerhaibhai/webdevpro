'use client';

import Link from 'next/link';
import { Product } from '@/lib/types';
import { useCartStore } from '@/store/cart-store';
import { useToast } from '@/components/shared/app-providers';

export function ProductCard({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const wishlist = useCartStore((s) => s.wishlist);
  const { push } = useToast();

  return (
    <div className="card">
      <Link href={`/product/${product.id}`} className="font-semibold">{product.name}</Link>
      <p className="text-sm text-slate-500">₹{product.price}</p>
      <div className="mt-3 flex gap-2">
        <button onClick={() => { add({ productId: product.id, vendorId: product.vendor_id, name: product.name, price: product.price }); push('Added to cart'); }} className="rounded-md bg-brand px-3 py-1 text-white">Add</button>
        <button onClick={() => toggleWishlist(product.id)} className="rounded-md border px-3 py-1">{wishlist.includes(product.id) ? '♥ Wishlisted' : '♡ Wishlist'}</button>
      </div>
    </div>
  );
}
