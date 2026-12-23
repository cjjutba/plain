"use client";

import { useState } from "react";

import { FolderIcon } from "@/components/icons/folder";
import { InboxIcon } from "@/components/icons/inbox";
import { PlusIcon } from "@/components/icons/plus";
import { UsersIcon } from "@/components/icons/users";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command";

export default function CommandDemo() {
  /* cmdk scrolls its selected item into view on mount, which would move the
     page. Starting with a value that matches nothing leaves it where it is. */
  const [value, setValue] = useState("-");
  return (
    <div className="w-full max-w-[340px] overflow-hidden rounded-xl border border-line shadow-pop">
      <Command label="Command menu" value={value} onValueChange={setValue}>
        <CommandInput placeholder="Search" />
        <CommandList className="max-h-[220px]">
          <CommandEmpty>Nothing found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem>
              <InboxIcon />
              Inbox
              <CommandShortcut>G I</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <FolderIcon />
              Projects
              <CommandShortcut>G P</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem>
              <PlusIcon />
              New issue
              <CommandShortcut>C</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <UsersIcon />
              Invite people
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}
