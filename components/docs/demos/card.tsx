"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function CardDemo() {
  return (
    <Card className="w-full max-w-[320px]">
      <CardHeader>
        <CardTitle level={2}>Team plan</CardTitle>
        <CardDescription>Adds SSO, an audit log and 10 more seats.</CardDescription>
        <CardAction>
          <Badge variant="ok">Current: Free</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-[26px] leading-none font-semibold tracking-[-0.02em] tabular-nums">
          $12<span className="text-[13px] font-normal tracking-normal text-ink-2"> per seat a month</span>
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost">Compare plans</Button>
        <Button>Upgrade</Button>
      </CardFooter>
    </Card>
  );
}
