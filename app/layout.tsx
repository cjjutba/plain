import type { Metadata } from "next";
import { Grab } from "@/components/site/grab";
import { MotionProvider } from "@/components/site/motion";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LOOK_SCRIPT } from "@/lib/look";
import { SITE_URL } from "@/lib/site";
import { FONTS } from "./fonts";
import "./globals.css";

/*
 * Every page inherits these. The title and the text of a shared link are the
 * page's own, and "./" is the page's own address, without its query.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Plain: black and white UI for web apps", template: "%s · Plain" },
  description: "Black and white React components on Radix, with one token file for colour, size and shape. Installed with the shadcn CLI.",
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "Plain", locale: "en", url: "./" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-density="comfortable"
      className={`${FONTS} dark h-full`}
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
    >
      <head>
        {/* Puts the saved look on <html> before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: LOOK_SCRIPT }} />
        {/* Sections fade in with script. Without it they are simply there. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body className="min-h-full">
        <MotionProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </MotionProvider>
        <Toaster />
        {process.env.NODE_ENV === "development" && <Grab />}
      </body>
    </html>
  );
}
