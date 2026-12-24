import { KitProviders } from "@/components/site/kit-providers";

export default function ComponentsLayout({ children }: { children: React.ReactNode }) {
  return <KitProviders>{children}</KitProviders>;
}
