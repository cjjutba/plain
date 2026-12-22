"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";

const PEOPLE = ["Ana Costa", "Jo Rivera", "Sam Okafor", "Mia Andersson", "Kai Dvorak", "Lena Fischer", "Omar Haddad", "Priya Nair", "Tom Becker", "Yuki Tanaka"];

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-[196px] w-full max-w-[260px] rounded-xl border border-line bg-surface shadow-card">
      <ul className="p-1.5">
        {PEOPLE.map((name) => (
          <li key={name} className="flex h-9 items-center gap-2.5 rounded-lg px-2">
            <Avatar size="sm">
              <AvatarFallback>
                {name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            {name}
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}
