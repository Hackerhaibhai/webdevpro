import { categories } from '@/lib/demo-data';

export default function CategoriesPage() {
  return <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{categories.map((c) => <div key={c.id} className="card text-center">{c.icon} {c.name}</div>)}</div>;
}
