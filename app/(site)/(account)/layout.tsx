import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ACCOUNT_PAGES } from "@/lib/accounts";

export const metadata: Metadata = { robots: { index: false } };

/** The pages for accounts and buying. The live site doesn't have them yet. */
export default function AccountLayout({ children }: { children: React.ReactNode }) {
  if (!ACCOUNT_PAGES) notFound();
  return children;
}
