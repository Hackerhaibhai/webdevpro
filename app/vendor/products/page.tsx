import { products } from '@/lib/demo-data';
export default function VendorProducts() { return <div className="space-y-3"><button className="rounded bg-brand px-4 py-2 text-white">+ Add Product</button>{products.map((p)=><div key={p.id} className="card flex justify-between"><span>{p.name}</span><span>Stock {p.stock}</span></div>)}</div>; }
