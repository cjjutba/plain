"use client";

import { Drawer, DrawerBody, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";

type Props = { open: boolean; onOpenChange: (open: boolean) => void; title: string; children: React.ReactNode };

/** The panel of the icons page on a small screen. icon-library.tsx loads it when it is needed. */
export function IconDrawer({ open, onOpenChange, title, children }: Props) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className="sr-only">
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription>How to add the {title} icon.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>{children}</DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
