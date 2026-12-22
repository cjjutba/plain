"use client";

import { useState } from "react";

import { MinusIcon } from "@/components/icons/minus";
import { PlusIcon } from "@/components/icons/plus";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { toast } from "@/components/ui/toast";

export default function DrawerDemo() {
  const [goal, setGoal] = useState(8);
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Set weekly goal</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Weekly goal</DrawerTitle>
          <DrawerDescription>How many issues the team closes each week.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="flex items-center justify-center gap-6 py-6">
          <Button variant="outline" size="icon" aria-label="Fewer" onClick={() => setGoal((g) => Math.max(1, g - 1))}>
            <MinusIcon />
          </Button>
          <span className="w-16 text-center text-[44px] leading-none font-semibold tracking-[-0.03em] tabular-nums">{goal}</span>
          <Button variant="outline" size="icon" aria-label="More" onClick={() => setGoal((g) => g + 1)}>
            <PlusIcon />
          </Button>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button size="lg" onClick={() => toast.success(`Goal set to ${goal} a week`)}>
              Save goal
            </Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button size="lg" variant="ghost">
              Cancel
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
