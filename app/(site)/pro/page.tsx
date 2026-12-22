import type { Metadata } from "next";

import { Soon } from "@/components/site/soon";

export const metadata: Metadata = {
  title: "Plain Pro",
  description: "Complete starter apps on top of the free kit, with routing, sign in and a database set up. There is no price or date yet.",
};

export default function Page() {
  return <Soon label="Plain Pro" title="Pro comes later." text="Complete starter apps on top of the free kit, with routing, sign in and a database set up. There is no price or date yet." />;
}
