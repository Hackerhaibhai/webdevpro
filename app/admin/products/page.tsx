import { products } from '@/lib/demo-data';
export default function AdminProducts() { return <div className="space-y-2">{products.map((p)=><div key={p.id} className="card">{p.name} - ₹{p.price}</div>)}</div>; }
