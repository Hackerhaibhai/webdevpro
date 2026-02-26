import { SkeletonCard } from '@/components/shared/skeleton-card';

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl space-y-3 p-4">
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </div>
  );
}
