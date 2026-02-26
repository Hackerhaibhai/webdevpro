export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="card text-center">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}
