"use client";

import { TeamMembers } from "@/components/blocks/team-members";
import { toast } from "@/components/ui/toast";

import { OnPage } from "./shared";

export default function TeamMembersPreview() {
  return (
    <OnPage className="max-w-[680px]">
      <TeamMembers onInvite={(m) => toast.success("Invite sent", { description: m.email })} onResend={() => toast.success("Invite sent again")} />
    </OnPage>
  );
}
