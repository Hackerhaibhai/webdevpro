import { vendors } from '@/lib/demo-data';
export default function AdminVendors() { return <div className="space-y-2">{vendors.map((v)=><div key={v.id} className="card flex justify-between"><span>{v.name}</span><button className="rounded border px-2">{v.approved ? 'Approved' : 'Approve'}</button></div>)}</div>; }
