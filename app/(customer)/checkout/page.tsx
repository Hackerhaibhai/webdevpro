'use client';

import { useState } from 'react';
import { useCartStore } from '@/store/cart-store';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const [address, setAddress] = useState('221B Baker Street, Bengaluru');
  const [payment, setPayment] = useState('cod');
  const clear = useCartStore((s) => s.clear);
  const router = useRouter();

  const placeOrder = async () => {
    await fetch('/api/orders', { method: 'POST' });
    clear();
    router.push('/orders');
  };

  return <div className="space-y-3"><div className="card"><h3 className="font-bold">Address</h3><textarea className="mt-2 w-full rounded border p-2" value={address} onChange={(e) => setAddress(e.target.value)} /></div><div className="card"><h3 className="font-bold">Payment</h3><select className="mt-2 rounded border p-2" value={payment} onChange={(e) => setPayment(e.target.value)}><option value="cod">Cash on Delivery</option><option value="upi">UPI</option><option value="card">Card</option></select></div><button onClick={placeOrder} className="rounded bg-brand px-4 py-2 text-white">Place Order</button></div>;
}
