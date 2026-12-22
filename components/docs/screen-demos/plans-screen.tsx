"use client";

import { COMPARE, ON_TEAM, QUESTIONS } from "@/components/docs/samples/account";
import { PlansScreen } from "@/components/screens/plans-screen";

import { later, useGo } from "./shared";

export default function PlansDemo() {
  const go = useGo();
  return <PlansScreen compare={COMPARE} questions={QUESTIONS} picker={{ ...ON_TEAM, onChange: () => later() }} onNavigate={go} />;
}
