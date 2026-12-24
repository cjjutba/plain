import { KitProviders } from "@/components/site/kit-providers";

export default function BlocksLayout({ children }: { children: React.ReactNode }) {
  return <KitProviders>{children}</KitProviders>;
}
