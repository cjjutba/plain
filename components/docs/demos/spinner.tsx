"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export default function SpinnerDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-5 text-ink">
        <Spinner className="size-3.5" />
        <Spinner />
        <Spinner className="size-6" />
      </div>
      <div className="flex items-center gap-2.5">
        <Button disabled>
          <Spinner aria-hidden />
          Saving
        </Button>
        <Button variant="outline" disabled>
          <Spinner aria-hidden />
          Loading more
        </Button>
      </div>
    </div>
  );
}
