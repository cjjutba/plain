import { KitProviders } from "@/components/site/kit-providers";

export default function ScreensLayout({ children }: { children: React.ReactNode }) {
  return <KitProviders>{children}</KitProviders>;
}
