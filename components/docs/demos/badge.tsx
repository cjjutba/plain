"use client";

import { Badge } from "@/components/ui/badge";

export default function BadgeDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        <Badge dot="#4c8bf5">Backend</Badge>
        <Badge dot="#a371f7">Design</Badge>
        <Badge dot="#e5a23a">Billing</Badge>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Badge variant="ok">Paid</Badge>
        <Badge variant="warn">Pending</Badge>
        <Badge variant="danger">Failed</Badge>
        <Badge variant="brand">Beta</Badge>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Badge variant="solid">New</Badge>
        <Badge variant="outline">Draft</Badge>
      </div>
    </div>
  );
}
