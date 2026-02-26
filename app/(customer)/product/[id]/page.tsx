import { notFound } from 'next/navigation';
import { products, vendors } from '@/lib/demo-data';
import { ProductCard } from '@/components/customer/product-card';

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) return notFound();
  const vendor = vendors.find((v) => v.id === product.vendor_id);

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="text-sm text-slate-500">Gallery placeholder</div>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p>Vendor: {vendor?.name}</p>
      </div>
      <ProductCard product={product} />
    </div>
  );
}
