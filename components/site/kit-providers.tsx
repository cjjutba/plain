import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";

/**
 * What the kit's parts need around them: tooltips and toasts. The layouts of
 * the pages that show live parts use it. A page without any stays lighter.
 */
export function KitProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TooltipProvider>{children}</TooltipProvider>
      <Toaster />
    </>
  );
}
