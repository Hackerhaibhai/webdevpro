'use client';

import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const loginAs = async (role: 'customer' | 'vendor' | 'admin') => {
    await fetch('/api/auth/demo-login', { method: 'POST', body: JSON.stringify({ role }) });
    router.push(role === 'customer' ? '/' : `/${role}/dashboard`);
  };

  return (
    <div className="mx-auto mt-20 max-w-md space-y-3 p-4">
      <h1 className="text-2xl font-bold">Demo Login</h1>
      <button onClick={() => loginAs('customer')} className="block w-full rounded border p-2">Continue as Customer</button>
      <button onClick={() => loginAs('vendor')} className="block w-full rounded border p-2">Continue as Vendor</button>
      <button onClick={() => loginAs('admin')} className="block w-full rounded border p-2">Continue as Admin</button>
      <a href="/preview" className="mt-2 block text-center text-sm text-brand underline">Open preview links</a>
    </div>
  );
}
