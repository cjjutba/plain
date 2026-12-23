import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { Snippet } from "@/components/docs/snippet";
import { Code } from "@/components/site/frame";
import { ModeSeg } from "@/components/site/look";

export const metadata: Metadata = docMeta("/docs/dark-mode");

export default function Page() {
  return (
    <DocPage
      href="/docs/dark-mode"
      sections={[
        {
          id: "class",
          title: "One class",
          body: (
            <>
              <p>
                Add <Code>dark</Code> to html. Every token has a dark value, so nothing else changes and your own screens need no{" "}
                <Code>dark:</Code> classes. The class also sets <Code>color-scheme</Code>, so scrollbars, time pickers and other parts the browser
                draws turn dark too.
              </p>
              <ModeSeg />
              <Snippet name="app/layout.tsx" code={`<html lang="en" className="dark">`} />
            </>
          ),
        },
        {
          id: "saved",
          title: "Remember the choice",
          body: (
            <>
              <p>
                If people can switch modes, set the class before the first paint. Otherwise a saved dark mode flashes light on every load. A short
                script in head does it.
              </p>
              <Snippet
                name="app/layout.tsx"
                code={`const setMode = \`try{if(localStorage.getItem("mode")==="dark")document.documentElement.classList.add("dark")}catch(e){}\`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setMode }} />
      </head>
      <body>{children}</body>
    </html>
  )
}`}
              />
              <p>
                A library such as next-themes does the same when you set <Code>attribute=&quot;class&quot;</Code>.
              </p>
            </>
          ),
        },
        {
          id: "islands",
          title: "One part of a page",
          body: (
            <>
              <p>
                <Code>dark</Code> and <Code>light</Code> also work on any wrapper. Everything inside takes that mode, whatever the page is in.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {(["light", "dark"] as const).map((m) => (
                  <div key={m} className={`${m} rounded-xl border border-line bg-page p-5 text-ink`}>
                    <p className="font-mono text-[12.5px] text-ink-2">class=&quot;{m}&quot;</p>
                    <p className="mt-2 font-medium">Always {m}</p>
                    <p className="mt-1 text-[14px] text-ink-2">This box ignores the switch above.</p>
                  </div>
                ))}
              </div>
              <Snippet name="app/page.tsx" code={`<section className="dark bg-page text-ink">\n  <Pricing />\n</section>`} />
            </>
          ),
        },
        {
          id: "portals",
          title: "Menus and dialogs",
          body: (
            <p>
              Menus, selects, tooltips, popovers, sheets and dialogs render into body, outside any wrapper. They follow the class on html. Put{" "}
              <Code>dark</Code> and <Code>data-density</Code> there when they should apply to the whole app.
            </p>
          ),
        },
      ]}
    />
  );
}
