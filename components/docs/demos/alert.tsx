"use client";

import { CircleCheckIcon } from "@/components/icons/circle-check";
import { TriangleAlertIcon } from "@/components/icons/triangle-alert";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function AlertDemo() {
  return (
    <div className="grid w-full max-w-[380px] gap-3">
      <Alert variant="warn">
        <TriangleAlertIcon />
        <AlertTitle>Your trial ends in 3 days</AlertTitle>
        <AlertDescription>Add a card to keep your projects.</AlertDescription>
      </Alert>
      <Alert variant="ok">
        <CircleCheckIcon />
        <AlertTitle>Domain verified</AlertTitle>
        <AlertDescription>Mail from acme.co now sends from your address.</AlertDescription>
      </Alert>
    </div>
  );
}
