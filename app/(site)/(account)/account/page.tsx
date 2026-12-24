import type { Metadata } from "next";

import { Account } from "@/components/site/account/account";
import { PRO_PRODUCTS } from "@/lib/pro";

export const metadata: Metadata = { title: "Your account", description: "Your saved items, your license key and your settings." };

export default function AccountPage() {
  return <Account products={PRO_PRODUCTS.map(({ name, title }) => ({ name: `${name}-app`, title }))} />;
}
