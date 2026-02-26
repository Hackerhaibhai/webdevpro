const status = ['placed', 'accepted', 'packed', 'out_for_delivery', 'delivered'];

export default function OrdersPage() {
  return (
    <div className="card">
      <h2 className="mb-3 text-xl font-bold">Order History</h2>
      <div className="mb-4">Order #OD1234 • ₹391</div>
      <ol className="space-y-2">
        {status.map((s, i) => <li key={s} className={i < 3 ? 'text-green-600' : ''}>• {s.replaceAll('_', ' ')}</li>)}
      </ol>
    </div>
  );
}
