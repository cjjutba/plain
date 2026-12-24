import { KitProviders } from "@/components/site/kit-providers";

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <KitProviders>{children}</KitProviders>;
}
