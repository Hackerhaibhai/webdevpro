import { products } from '@/lib/demo-data';

export default function SearchPage() {
  return <div className="space-y-3"><div className="card">Recent searches: milk, paneer tikka, atta</div>{products.map((p) => <div key={p.id} className="card">{p.name}</div>)}</div>;
}
