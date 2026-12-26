import type { Metadata } from "next";
import { Grab } from "@/components/site/grab";
import { LoadFirst, LoadNear } from "@/components/site/near";
import { WHOLE_PAGES } from "@/lib/ahead";
import { FOLD_SCRIPT } from "@/lib/folds";
import { LOOK_SCRIPT } from "@/lib/look";
import { MEMBER_SCRIPT } from "@/lib/member-script";
import { SITE_URL } from "@/lib/site";
import { FONTS } from "./fonts";
import "./site.css";

/*
 * Every page inherits these. The title and the text of a shared link are the
 * page's own, and "./" is the page's own address, without its query.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Plain: a whole product for React", template: "%s · Plain" },
  description: "A whole product, screens and components for React, as code you own. The kit is free and installs with the shadcn CLI.",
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
        {/* Puts the saved look, and who is signed in, on <html> before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: `${LOOK_SCRIPT};${FOLD_SCRIPT};${MEMBER_SCRIPT}` }} />
        {/* Sections fade in with script. Without it they are simply there. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body className="min-h-full">
        {children}
        <LoadNear />
        {WHOLE_PAGES && <LoadFirst />}
        {process.env.NODE_ENV === "development" && <Grab />}
      </body>
    </html>
  );
}
