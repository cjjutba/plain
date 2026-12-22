"use client";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { BellIcon } from "@/components/icons/bell";
import { DownloadIcon } from "@/components/icons/download";
import { SearchIcon } from "@/components/icons/search";
import { Button } from "@/components/ui/button";

export default function ButtonDemo() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button size="xs" variant="secondary">
          Extra small
        </Button>
        <Button size="sm" variant="secondary">
          Small
        </Button>
        <Button variant="secondary">Default</Button>
        <Button size="md" variant="secondary">
          Medium
        </Button>
        <Button size="lg" variant="secondary">
          Large
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button>
          Continue
          <ArrowRightIcon />
        </Button>
        <Button variant="secondary">
          <DownloadIcon />
          Download
        </Button>
        <Button size="icon" variant="secondary" aria-label="Search">
          <SearchIcon />
        </Button>
        <Button size="icon" variant="outline" aria-label="Notifications">
          <BellIcon />
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button size="md" ripple>
          Ripple
        </Button>
        <Button size="md" variant="outline" ripple>
          Ripple
        </Button>
      </div>
    </div>
  );
}
