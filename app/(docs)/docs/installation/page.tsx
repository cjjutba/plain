import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Code } from "@/components/site/frame";
import { Steps } from "@/components/site/install";

export const metadata: Metadata = docMeta("/docs/installation");

export default function Page() {
  return (
    <DocPage
      href="/docs/installation"
      sections={[
        {
          id: "requirements",
          title: "Before you start",
          body: (
            <>
              <p>Plain installs into a project that already has these three.</p>
              <List
                items={[
                  "React 19",
                  "Tailwind CSS v4",
                  <>
                    shadcn, which means a <Code>components.json</Code> at the root. Run <Code>npx shadcn@latest init</Code> if you don&apos;t have
                    one.
                  </>,
                ]}
              />
              <p>Plain components sit next to any shadcn ones you already have.</p>
            </>
          ),
        },
        {
          id: "install",
          title: "Install",
          body: <Steps stacked />,
        },
        {
          id: "use",
          title: "Use a component",
          body: (
            <>
              <p>
                Components land in <Code>components/ui</Code> and import like any other file in your app. Variants and sizes are props.
              </p>
              <Snippet
                name="app/invoices/toolbar.tsx"
                code={`import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function Toolbar() {
  return (
    <div className="flex items-center gap-2">
      <Badge variant="ok">Paid</Badge>
      <Button variant="secondary">Filter</Button>
      <Button>New invoice</Button>
    </div>
  )
}`}
              />
            </>
          ),
        },
        {
          id: "providers",
          title: "Two things to add once",
          body: (
            <>
              <p>
                Tooltips need a provider and toasts need a place to appear. Add both to your root layout when you install{" "}
                <A href="/components/tooltip">Tooltip</A> or <A href="/components/toast">Toast</A>.
              </p>
              <Snippet
                name="app/layout.tsx"
                code={`import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
      </body>
    </html>
  )
}`}
              />
            </>
          ),
        },
        {
          id: "updating",
          title: "Updating",
          body: (
            <p>
              The CLI copies each file once. To take a newer version, run the same <Code>add</Code> command again. It asks before it overwrites a
              file, so your edits are safe until you say yes. The <A href="/docs/changelog">changelog</A> lists what changed.
            </p>
          ),
        },
      ]}
    />
  );
}
