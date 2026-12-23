"use client";

import { CreateWorkspace } from "@/components/blocks/create-workspace";
import { toast } from "@/components/ui/toast";

import { InMiddle, later } from "./shared";

export default function CreateWorkspacePreview() {
  return (
    <InMiddle className="max-w-[448px]">
      <CreateWorkspace
        domain="acme.app/"
        onCheck={async (slug) => {
          await later(400);
          return slug !== "acme";
        }}
        onCreate={async ({ name }) => {
          await later();
          toast.success(`${name} is ready`);
        }}
      />
    </InMiddle>
  );
}
