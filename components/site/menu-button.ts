"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

import { useCallOff, useOnDemand } from "./on-demand";

/** What a menu gets that is loaded when someone reaches for its button. */
export type LateMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The button gets the focus back. */
  button: React.RefObject<HTMLButtonElement | null>;
  /** The id of the button, which names the menu. */
  labelledBy: string;
};

/**
 * A button whose menu is downloaded when someone reaches for it. `props` go on the button and `menu` on
 * the menu, which is null until it is here. The menu hangs from a span over the button, so the button itself
 * stays where it is, with its focus, when that arrives.
 */
export function useMenuButton<T>(load: () => Promise<T>) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [Menu, want] = useOnDemand(load, close);
  useCallOff(open && !Menu, close);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  /* The time of a press on the button while the menu is open. That press closes the menu by itself, but with a finger
     the menu is gone by the time the click comes, so the click would open it again. The page may take no presses
     then, so the place says where it was. */
  const closing = useRef(0);
  useEffect(() => {
    if (!open) return;
    const onPress = (e: PointerEvent) => {
      const box = button.current!.getBoundingClientRect();
      const on = e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom;
      closing.current = on ? e.timeStamp : 0;
      /* It is about this one click, wherever that lands. A screen reader can send the next one without a press. */
      window.addEventListener("click", () => (closing.current = 0), { once: true });
    };
    window.addEventListener("pointerdown", onPress, true);
    return () => window.removeEventListener("pointerdown", onPress, true);
  }, [open]);
  const show = () => {
    /* Safari does not focus a button that is pressed, and closing the menu gives the focus back to it. */
    button.current?.focus();
    want();
    setOpen(true);
  };
  const props = {
    id,
    "aria-haspopup": "menu",
    "aria-expanded": open,
    onPointerEnter: want,
    onFocus: want,
    onPointerDown: (e: React.PointerEvent) => {
      if (e.timeStamp !== closing.current) closing.current = 0;
    },
    onClick: () => {
      if (closing.current || open) {
        closing.current = 0;
        setOpen(false);
      } else show();
    },
    onKeyDown: (e: React.KeyboardEvent) => {
      closing.current = 0;
      if (e.key !== "ArrowDown") return;
      e.preventDefault();
      show();
    },
  } as const;
  return { Menu, button, props, menu: { open, onOpenChange: setOpen, button, labelledBy: id } satisfies LateMenuProps };
}
