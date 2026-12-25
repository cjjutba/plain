import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { COLUMN } from "@/components/site/frame";
import { ACCOUNT_PAGES } from "@/lib/accounts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { robots: { index: false } };

/** The pages for accounts and buying. The live site doesn't have them yet. */
export default function AccountLayout({ children }: { children: React.ReactNode }) {
  if (!ACCOUNT_PAGES) notFound();
  return <div className={cn(COLUMN, "flex flex-1 flex-col")}>{children}</div>;
}
