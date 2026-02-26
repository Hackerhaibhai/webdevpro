import Link from 'next/link';

export function DashboardShell({ title, links, children }: { title: string; links: { href: string; label: string }[]; children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen md:grid-cols-[220px_1fr]">
      <aside className="border-r bg-slate-900 p-4 text-slate-100">
        <h2 className="mb-4 text-lg font-bold">{title}</h2>
        <nav className="space-y-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="block rounded-md px-3 py-2 hover:bg-slate-800">
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="p-6">{children}</main>
    </div>
  );
}
