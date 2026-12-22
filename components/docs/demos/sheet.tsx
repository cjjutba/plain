"use client";

import { useId } from "react";

import { PencilIcon } from "@/components/icons/pencil";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";

export default function SheetDemo() {
  const id = useId();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">
          <PencilIcon />
          Edit issue
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit issue</SheetTitle>
          <SheetDescription>Changes save when you press Save.</SheetDescription>
        </SheetHeader>
        <SheetBody className="grid content-start gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor={`${id}-t`}>Title</Label>
            <Input id={`${id}-t`} defaultValue="Export invoices as CSV" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={`${id}-d`}>Notes</Label>
            <Textarea id={`${id}-d`} placeholder="Add a note" />
          </div>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="ghost">Cancel</Button>
          </SheetClose>
          <SheetClose asChild>
            <Button>Save</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
