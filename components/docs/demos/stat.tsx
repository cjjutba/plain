"use client";

import { CreditCardIcon } from "@/components/icons/credit-card";
import { UsersIcon } from "@/components/icons/users";
import { Stat, StatDelta, StatHint, StatLabel, StatValue } from "@/components/ui/stat";

export default function StatDemo() {
  return (
    <div className="grid w-full max-w-[420px] grid-cols-2 gap-3">
      <Stat className="rounded-xl border border-line bg-surface p-4 shadow-card">
        <StatLabel>
          <CreditCardIcon />
          Revenue
        </StatLabel>
        <StatValue>$48,200</StatValue>
        <StatHint>
          <StatDelta trend="up">
            <span className="sr-only">Up </span>12.4%
          </StatDelta>
          vs last month
        </StatHint>
      </Stat>
      <Stat className="rounded-xl border border-line bg-surface p-4 shadow-card">
        <StatLabel>
          <UsersIcon />
          Churn
        </StatLabel>
        <StatValue>2.1%</StatValue>
        <StatHint>
          <StatDelta trend="down" good="down">
            <span className="sr-only">Down </span>0.4 pts
          </StatDelta>
          vs last month
        </StatHint>
      </Stat>
      <Stat className="col-span-2 rounded-xl border border-line bg-surface p-4 shadow-card">
        <StatLabel>Open issues</StatLabel>
        <StatValue>128</StatValue>
        <StatHint>
          <StatDelta trend="flat">No change</StatDelta>
          this week
        </StatHint>
      </Stat>
    </div>
  );
}
