import Link from 'next/link';
import { categories, products, vendors } from '@/lib/demo-data';
import { ProductCard } from '@/components/customer/product-card';

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {categories.map((cat) => (
          <Link key={cat.id} href="/categories" className="card text-center">
            <div className="text-2xl">{cat.icon}</div>
            <p className="mt-2 font-semibold">{cat.name}</p>
          </Link>
        ))}
      </section>
      <section className="card bg-gradient-to-r from-cyan-500 to-blue-600 text-white">Lightning Delivery in 20 minutes ⚡</section>
      <section>
        <h2 className="mb-3 text-xl font-bold">Restaurants</h2>
        <div className="grid gap-3 md:grid-cols-3">{vendors.filter((v) => v.type === 'restaurant').map((v) => <div key={v.id} className="card">{v.name}</div>)}</div>
      </section>
      <section>
        <h2 className="mb-3 text-xl font-bold">Kirana & Grocery</h2>
        <div className="grid gap-3 md:grid-cols-3">{vendors.filter((v) => v.type !== 'restaurant').map((v) => <div key={v.id} className="card">{v.name}</div>)}</div>
      </section>
      <section>
        <h2 className="mb-3 text-xl font-bold">Popular items</h2>
        <div className="grid gap-3 md:grid-cols-3">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </div>
  );
}
