"use client";

import { AtSignIcon } from "@/components/icons/at-sign";
import { CopyIcon } from "@/components/icons/copy";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { toast } from "@/components/ui/toast";

export default function InputGroupDemo() {
  return (
    <div className="grid w-full max-w-[300px] gap-3">
      <InputGroup>
        <InputGroupAddon>https://</InputGroupAddon>
        <InputGroupInput className="pl-0.5" defaultValue="acme.co" aria-label="Website" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <AtSignIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="username" aria-label="Username" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>$</InputGroupAddon>
        <InputGroupInput className="pl-1.5" defaultValue="1,200.00" inputMode="decimal" aria-label="Amount" />
        <InputGroupAddon align="inline-end">USD</InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput defaultValue="plain.cjjutba.dev/r/button" readOnly aria-label="Link" />
        <InputGroupAddon align="inline-end">
          <Button variant="ghost" size="icon-sm" aria-label="Copy link" onClick={() => toast("Link copied")}>
            <CopyIcon />
          </Button>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
