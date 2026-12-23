import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List, Sub } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Code } from "@/components/site/frame";
import { ShadcnCommand, Steps } from "@/components/site/install";
import { findComponent } from "@/lib/catalog";
import { DIFFERENT_API, MISSING_PARTS, MISSING_PROPS, PINNED_REGISTRY, REPO_URL, SHARED_WITH_SHADCN } from "@/lib/install";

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
            </>
          ),
        },
        {
          id: "existing",
          title: "If you already have shadcn components",
          body: (
            <>
              <p>
                Plain replaces files with the same name. {SHARED_WITH_SHADCN.length} of its components share a file name with one of shadcn&apos;s and go in
                the same <Code>components/ui</Code> folder, and many items bring <Code>button.tsx</Code>. So commit first, then look before you write:
              </p>
              <ShadcnCommand args="add @plain/dialog --dry-run" />
              <p>
                <Code>--dry-run</Code> lists every file the command would create or overwrite. <Code>--diff</Code> in its place shows the changes in each.
                Neither writes anything.
              </p>
              <List
                items={[
                  <>
                    The CLI asks about each file that differs, and No is the default. <Code>--overwrite</Code> says yes to all of them.
                  </>,
                  <>
                    In a script, or in an agent with no terminal, nobody can answer. The command then stops at the first question without an error, and the
                    files after it are missing. Use <Code>--overwrite</Code>, or put <Code>yes n |</Code> in front of the command to keep your files and
                    get the rest. Don&apos;t keep an older <Code>styles/plain.css</Code> that way: take the new one first with{" "}
                    <Code>add @plain/tokens --overwrite</Code>, because every component needs it.
                  </>,
                  <>
                    With npm, the CLI can also stop at a question about React 19, which <Code>--overwrite</Code> does not answer. It means a package in
                    your project is too old for React 19, often <Code>react-day-picker</Code> 8. Install <Code>react-day-picker@^10</Code> first.
                  </>,
                  "If you keep your own Button, Plain's blocks and larger components run on it. It lacks sizes and variants they use, so expect type errors and a mixed look.",
                  "A later add from shadcn or another registry can offer to replace Plain's file in the same way.",
                ]}
              />
              <Sub title="The names they share">
                <p className="font-mono text-[12.5px] leading-relaxed text-ink">{SHARED_WITH_SHADCN.join(", ")}</p>
                <p>
                  A project from before Sonner may also have a <Code>toast.tsx</Code>, which Plain&apos;s replaces.
                </p>
              </Sub>
              <Sub title="Where the parts differ">
                <p>
                  Most take the same props, with a few more variants. These work another way, so code written for shadcn&apos;s version has to change. Run a
                  typecheck after the install to find the places.
                </p>
                <List
                  items={DIFFERENT_API.map((c) => (
                    <>
                      <A href={`/components/${c.name}`}>{c.title}</A>. {c.text}
                    </>
                  ))}
                />
                <p>In the rest, a few parts take less than shadcn&apos;s do:</p>
                <List
                  items={MISSING_PROPS.map((p) => (
                    <>
                      <A href={`/components/${p.name}`}>{p.part}</A> has no {p.props}.
                    </>
                  ))}
                />
                <p>
                  Some files also leave out parts that shadcn&apos;s export. An import of one of these fails after an overwrite, in shadcn&apos;s own blocks
                  too:
                </p>
                <List
                  items={Object.entries(MISSING_PARTS).map(([name, parts]) => (
                    <>
                      <A href={`/components/${name}`}>{findComponent(name)?.title}</A>: <span className="font-mono text-[12.5px] text-ink">{parts.join(", ")}</span>
                    </>
                  ))}
                />
              </Sub>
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
            <>
              <p>
                The CLI copies each file once, and nothing changes until you ask. The <A href="/docs/changelog">changelog</A> lists what is new. To take it,
                look at the difference first, then run the same command without <Code>--diff</Code>:
              </p>
              <ShadcnCommand args="add @plain/button --diff" />
              <p>
                It asks before it overwrites a file you have changed. When it asks about <Code>styles/plain.css</Code>, say yes. Take that file before any
                other, because every component needs the tokens in the newest one:
              </p>
              <ShadcnCommand args="add @plain/tokens --overwrite" />
              <p>
                New components on an old copy look broken: a solid red button has no background, cards and dialogs lose their corners, and focus marks go
                missing. If you wrote your own colours in that file, move them to{" "}
                <A href="/docs/theming#change">your stylesheet</A> before you overwrite it. After that you can always take the new file.
              </p>
            </>
          ),
        },
        {
          id: "pin",
          title: "Pin a release",
          body: (
            <>
              <p>
                The site serves the latest release. To stay on one, point the registry at its git tag instead, with the number in place of{" "}
                <Code>&lt;version&gt;</Code>:
              </p>
              <Snippet name="components.json" lang="json" code={`"registries": {\n  "@plain": "${PINNED_REGISTRY}"\n}`} />
              <p>
                Everything an item brings comes from the same tag. A release makes its tag, from 1.0.0 on, so pick a number from the{" "}
                <A href={`${REPO_URL}/tags`}>list of tags</A>. Earlier versions have none.
              </p>
              <p>
                From 1.0.0 the number tells you what an update asks of you. A patch such as 1.0.1 only fixes and improves. A minor such as 1.1.0 adds
                things, and can change a colour or a size. A major such as 2.0.0 has changes you need to act on, and the{" "}
                <A href="/docs/changelog">changelog</A> says which.
              </p>
            </>
          ),
        },
        {
          id: "other-setups",
          title: "Monorepos, Windows and other aliases",
          body: (
            <List
              items={[
                <>
                  In shadcn&apos;s monorepo, run every <Code>add</Code> inside the ui package (<Code>cd packages/ui</Code>), and add the registry to the{" "}
                  <Code>components.json</Code> there. The components and their icons then land together, and you import both from{" "}
                  <Code>@workspace/ui/components</Code>. Run it from <Code>apps/web</Code> and the icons, blocks and screens go to the app while the
                  components go to the package. The tokens land in <Code>packages/ui/styles/plain.css</Code>, which{" "}
                  <Code>packages/ui/src/styles/globals.css</Code> imports as <Code>../../styles/plain.css</Code>.
                </>,
                <>
                  Icons, blocks and screens go under the folder your <Code>components</Code> alias points at, on every system. With{" "}
                  <Code>@/app/_components</Code>, the bell is <Code>@/app/_components/icons/bell</Code>. The CLI rewrites the imports in the files it writes.
                  In the examples here, swap <Code>@/components</Code> for your alias.
                </>,
              ]}
            />
          ),
        },
      ]}
    />
  );
}
