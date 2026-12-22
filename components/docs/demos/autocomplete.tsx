"use client";

import { Autocomplete, AutocompleteContent, AutocompleteEmpty, AutocompleteInput, AutocompleteItem, AutocompleteList } from "@/components/ui/autocomplete";
import { Label } from "@/components/ui/label";

const LABELS = ["bug", "feature", "docs", "design", "performance", "accessibility", "billing", "mobile", "security"];

export default function AutocompleteDemo() {
  return (
    <div className="grid w-full max-w-[260px] gap-1.5">
      <Label htmlFor="autocomplete-label">Label</Label>
      <Autocomplete items={LABELS}>
        <AutocompleteInput id="autocomplete-label" placeholder="Type a label, or make a new one" />
        <AutocompleteContent>
          <AutocompleteEmpty>No label yet. Press Enter to keep what you typed.</AutocompleteEmpty>
          <AutocompleteList>
            {(label: string) => (
              <AutocompleteItem key={label} value={label}>
                {label}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <p className="text-[13px] text-ink-2">Any text is allowed. The list only suggests.</p>
    </div>
  );
}
