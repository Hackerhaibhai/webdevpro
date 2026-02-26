import { vendors } from '@/lib/demo-data';

export default function RestaurantsPage() {
  return <div className="space-y-3">{vendors.filter((v) => v.type === 'restaurant').map((v) => <div key={v.id} className="card">{v.name} • ⭐ {v.rating}</div>)}</div>;
}
