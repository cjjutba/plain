"use client";

import { useEffect, useEffectEvent } from "react";

/** A link in a window that takes this tab to a page of the site, also when it is the page someone is on. */
function leads(e: MouseEvent) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
  const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>("[role=dialog] a[href]");
  return !!link && !link.target && link.origin === window.location.origin;
}

/**
 * Closes a window when its page is left: a link in it, Back or Forward. The header stays when the
 * page changes, and Next keeps the pages someone came from, so an open window would stay over the
 * next page or be there again after Forward. Every window and menu of the site uses this, but not
 * one that has an address of its own, such as the dialog of a product.
 */
export function useCloseOnLeave(open: boolean, onOpenChange: (open: boolean) => void) {
  const close = useEffectEvent(() => onOpenChange(false));
  useEffect(() => {
    if (!open) return;
    const page = window.location.pathname;
    const onClick = (e: MouseEvent) => leads(e) && close();
    const onPopState = () => close();
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
      if (window.location.pathname !== page) close();
    };
  }, [open]);
}
