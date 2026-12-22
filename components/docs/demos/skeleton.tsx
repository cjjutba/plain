"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonDemo() {
  return (
    <div className="grid w-full max-w-[280px] gap-4">
      {[0, 1, 2].map((n) => (
        <div key={n} className="flex items-center gap-3">
          <Skeleton className="size-8 rounded-full" />
          <div className="grid flex-1 gap-1.5">
            <Skeleton className="h-3.5" style={{ width: `${[72, 58, 66][n]}%` }} />
            <Skeleton className="h-3" style={{ width: `${[44, 36, 50][n]}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
