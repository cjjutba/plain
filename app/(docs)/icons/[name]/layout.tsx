import { KitProviders } from "@/components/site/kit-providers";

export default function IconLayout({ children }: { children: React.ReactNode }) {
  return <KitProviders>{children}</KitProviders>;
}
