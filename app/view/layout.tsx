import "@/app/globals.css";

import { KitProviders } from "@/components/site/kit-providers";

export default function ViewLayout({ children }: { children: React.ReactNode }) {
  return <KitProviders>{children}</KitProviders>;
}
