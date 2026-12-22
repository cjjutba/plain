"use client";

import { useId } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export default function PopoverDemo() {
  const id = useId();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Rename view</Button>
      </PopoverTrigger>
      <PopoverContent align="start" aria-label="Rename view" className="grid gap-3">
        <div className="grid gap-1.5">
          <Label htmlFor={id}>View name</Label>
          <Input id={id} defaultValue="Active issues" />
        </div>
        <Button size="sm" className="justify-self-end">
          Save
        </Button>
      </PopoverContent>
    </Popover>
  );
}
