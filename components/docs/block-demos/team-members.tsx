"use client";

import { TeamMembers } from "@/components/blocks/team-members";
import { MEMBERS } from "@/components/docs/samples/account";

import { later, OnPage } from "./shared";

export default function TeamMembersPreview() {
  return (
    <OnPage className="max-w-[680px]">
      <TeamMembers
        defaultMembers={MEMBERS}
        onInvite={() => later(600)}
        onRoleChange={() => later(400)}
        onRemove={() => later(600)}
        onResend={() => later(600)}
      />
    </OnPage>
  );
}
