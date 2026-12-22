"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { Label } from "@/components/ui/label";

type Person = { value: string; label: string };

const TEAM: Person[] = [
  { value: "ana", label: "Ana Costa" },
  { value: "jo", label: "Jo Rivera" },
  { value: "sam", label: "Sam Okafor" },
  { value: "mia", label: "Mia Andersson" },
  { value: "kai", label: "Kai Dvorak" },
  { value: "lena", label: "Lena Fischer" },
  { value: "omar", label: "Omar Haddad" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("");

export default function ComboboxDemo() {
  return (
    <div className="grid w-full max-w-[260px] gap-1.5">
      <Label htmlFor="combobox-assignee">Assignee</Label>
      <Combobox items={TEAM} defaultValue={TEAM[2]}>
        <ComboboxInput id="combobox-assignee" placeholder="Pick a person" />
        <ComboboxContent>
          <ComboboxEmpty>No one by that name.</ComboboxEmpty>
          <ComboboxList>
            {(person: Person) => (
              <ComboboxItem key={person.value} value={person}>
                <Avatar size="sm">
                  <AvatarFallback>{initials(person.label)}</AvatarFallback>
                </Avatar>
                {person.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
