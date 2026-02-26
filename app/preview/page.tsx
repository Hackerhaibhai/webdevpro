import Link from 'next/link';

const links = [
  { href: '/', label: 'Customer App Preview', desc: 'Browse categories, cart, orders, and profile.' },
  { href: '/login', label: 'Role Switcher', desc: 'Pick Customer, Vendor, or Admin demo role.' },
  { href: '/vendor/dashboard', label: 'Vendor Panel Preview', desc: 'Vendor KPIs, products, and order management.' },
  { href: '/admin/dashboard', label: 'Admin Panel Preview', desc: 'Platform dashboards and management sections.' },
];

export default function PreviewPage() {
  return (
    <div className="mx-auto mt-10 max-w-3xl space-y-4 p-4">
      <h1 className="text-3xl font-bold">ZappoCart Preview Links</h1>
      <p className="text-slate-600 dark:text-slate-300">Use these quick links to preview each role experience.</p>
      <div className="grid gap-3">
        {links.map((item) => (
          <Link key={item.href} href={item.href} className="card block hover:border-brand">
            <p className="font-semibold text-brand">{item.label}</p>
            <p className="text-sm text-slate-500">{item.desc}</p>
            <p className="mt-1 text-xs text-slate-400">{item.href}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
