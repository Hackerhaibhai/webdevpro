'use client';

import { useCartStore } from '@/store/cart-store';

export default function ProfilePage() {
  const wishlist = useCartStore((s) => s.wishlist);
  return <div className="space-y-3"><div className="card"><h2 className="font-bold">Profile Info</h2><p>Demo Customer</p><p>demo@zappocart.com</p></div><div className="card"><h2 className="font-bold">Address</h2><p>221B Baker Street, Bengaluru</p></div><div className="card"><h2 className="font-bold">Wishlist</h2><p>{wishlist.length} item(s)</p></div></div>;
}
