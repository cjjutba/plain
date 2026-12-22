"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { APP_NAME } from "@/components/docs/samples/account";
import { type StatusKind, StatusScreen } from "@/components/screens/status-screen";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { later, useGo } from "./shared";

const KINDS: { value: StatusKind; label: string }[] = [
  { value: "not-found", label: "Not found" },
  { value: "error", label: "Error" },
  { value: "no-access", label: "No access" },
];

export default function StatusDemo() {
  const go = useGo();
  const router = useRouter();
  const [kind, setKind] = useState<StatusKind>("not-found");
  return (
    <>
      <StatusScreen
        key={kind}
        kind={kind}
        appName={APP_NAME}
        reference="9f2c-41ab"
        email="jo@acme.dev"
        helpHref="#"
        onBack={() => router.back()}
        onRetry={async () => {
          await later();
          throw new Error("Still down, to show what that looks like");
        }}
        onAsk={() => later()}
        onSwitch={() => go("/sign-in")}
        onNavigate={go}
      />
      {/* Not part of the screen. It shows the other two. */}
      <div className="fixed inset-x-0 bottom-6 flex justify-center">
        <ToggleGroup type="single" aria-label="Show" value={kind} onValueChange={(v) => v && setKind(v as StatusKind)}>
          {KINDS.map((k) => (
            <ToggleGroupItem key={k.value} value={k.value}>
              {k.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </>
  );
}
