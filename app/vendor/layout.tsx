import { DashboardShell } from '@/components/layout/dashboard-shell';

const links = [
  { href: '/vendor/dashboard', label: 'Dashboard' },
  { href: '/vendor/products', label: 'Products' },
  { href: '/vendor/orders', label: 'Orders' },
  { href: '/vendor/analytics', label: 'Analytics' },
  { href: '/vendor/profile', label: 'Profile' },
];

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell title="Vendor Panel" links={links}>{children}</DashboardShell>;
}
