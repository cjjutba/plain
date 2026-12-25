"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * A link to the page of an icon. A list shows hundreds, so a page is loaded ahead when
 * someone points at its link or tabs to it, and not when the link comes into view. Each of
 * those is also a request the Worker answers on Cloudflare, which has a limit a day.
 */
export function IconLink({ onPointerEnter, onFocus, ...props }: Omit<React.ComponentProps<typeof Link>, "prefetch">) {
  const [near, setNear] = useState(false);
  return (
    <Link
      prefetch={near ? null : false}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        setNear(true);
      }}
      onFocus={(e) => {
        onFocus?.(e);
        setNear(true);
      }}
      {...props}
    />
  );
}
