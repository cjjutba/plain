"use client";

import { PlansScreen } from "@/components/screens/plans-screen";

import { later, useGo } from "./shared";

export default function PlansDemo() {
  const go = useGo();
  return <PlansScreen picker={{ onChange: () => later() }} onNavigate={go} />;
}
