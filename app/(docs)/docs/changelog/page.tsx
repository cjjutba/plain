import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List } from "@/components/docs/page";
import { Code } from "@/components/site/frame";
import { findBlock } from "@/lib/blocks";
import { findComponent } from "@/lib/catalog";
import { findScreen } from "@/lib/screens";
import { MCP_URL } from "@/lib/site";

export const metadata: Metadata = docMeta("/docs/changelog");

/* The components each release added, written out, so a later change to the catalog never changes what an old release says. */
const ADDED = {
  "0.1": ["button", "input", "textarea", "label", "select", "checkbox", "switch", "dialog", "dropdown-menu", "tooltip", "tabs", "badge", "avatar"],
  "0.2": ["copy-button", "toggle-group", "kbd", "sheet", "popover", "command", "toast", "breadcrumb", "sidebar", "card", "alert", "accordion", "collapsible", "code-block", "skeleton", "separator", "scroll-area"],
  "0.3": ["button-group", "toggle", "field", "radio-group", "slider", "number-field", "input-otp", "input-group", "search-field", "combobox", "autocomplete", "tag-input", "calendar", "date-picker", "file-upload", "form", "alert-dialog", "hover-card", "drawer", "context-menu", "pagination", "navigation-menu", "menubar", "stepper", "table", "data-table", "spinner", "progress", "meter", "empty-state", "stat", "timeline", "tree-view", "carousel", "resizable"],
};

/* The blocks 0.5 added. */
const V05 = ["app-shell", "page-header", "detail-panel", "notification-panel", "sign-in", "verify-code", "settings-group", "team-members", "billing", "api-keys", "danger-zone", "create-workspace", "setup-checklist", "filter-table", "activity-feed", "analytics", "chat-composer", "chat-thread", "agent-steps", "approval-card"];

/* The screens each release added. */
const V06_SCREENS = ["overview-screen", "issues-screen", "settings-screen", "ask-screen", "chat-screen", "sign-in-screen", "inbox-screen", "issue-detail-screen", "board-screen", "projects-screen", "calendar-screen", "onboarding-screen", "plans-screen", "status-screen"];
const V07_SCREENS = ["email-sign-in-screen", "split-sign-in-screen", "sign-up-screen", "forgot-password-screen", "check-email-screen"];
const V07_BLOCKS = ["provider-buttons", "email-sign-in", "sign-up", "forgot-password", "check-email", "auth-layout"];

/** A sentence of links to blocks or screens. */
function Built({ kind, names }: { kind: "blocks" | "screens"; names: string[] }) {
  return (
    <p>
      {names.map((name, n) => (
        <span key={name}>
          {n > 0 && ", "}
          <A href={`/${kind}/${name}`}>{(kind === "blocks" ? findBlock(name) : findScreen(name))?.title}</A>
        </span>
      ))}
      .
    </p>
  );
}

function Names({ of }: { of: keyof typeof ADDED }) {
  return (
    <p>
      {ADDED[of].map((name, n) => (
        <span key={name}>
          {n > 0 && ", "}
          <A href={`/components/${name}`}>{findComponent(name)?.title ?? name}</A>
        </span>
      ))}
      .
    </p>
  );
}

export default function Page() {
  return (
    <DocPage
      href="/docs/changelog"
      sections={[
        {
          id: "v0-7",
          title: "0.7, December 2026",
          body: (
            <>
              <p className="font-medium text-ink">Five more ways in</p>
              <Built kind="screens" names={V07_SCREENS} />
              <p className="font-medium text-ink">Six new blocks</p>
              <Built kind="blocks" names={V07_BLOCKS} />
              <p className="font-medium text-ink">Changed</p>
              <List
                items={[
                  <>
                    <A href="/blocks/sign-in">Sign in</A> takes <Code>providers</Code>, so it can show Apple, Microsoft, a passkey or SSO, and{" "}
                    <Code>providerLayout</Code> to put them side by side. A provider that fails now says so under the buttons, not under the password.
                  </>,
                  <>
                    Its <Code>Provider</Code> type has six values, where it had two. Update the type of your own <Code>onProvider</Code> if it named them.
                  </>,
                  <>
                    <A href="/blocks/sign-in">Sign in</A> and <A href="/blocks/verify-code">Verify code</A> take <Code>bare</Code>, for a page with no card.
                  </>,
                  <>
                    <A href="/screens">Screens</A> are listed by category, on their page, in the sidebar and in <Code>list_screens</Code>.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          id: "v0-6",
          title: "0.6, December 2026",
          body: (
            <>
              <p className="font-medium text-ink">The first fourteen screens</p>
              <Built kind="screens" names={V06_SCREENS} />
              <List
                items={[
                  <>
                    <A href="/screens">Screens</A> are whole pages built from the blocks. They are free, and installing one brings every block it uses.
                  </>,
                  "Together they are one small app. The links in each preview open the next screen, and what you change in one is there in the next until you reload.",
                  <>
                    The MCP server has two new tools, <Code>list_screens</Code> and <Code>get_screen</Code>, and its install command covers screens.
                    Each screen page is also markdown at <Code>/screens/&lt;name&gt;.md</Code>.
                  </>,
                ]}
              />
              <p className="font-medium text-ink">Icons</p>
              <List
                items={[
                  <>
                    <A href="/icons">128 icons</A> of our own, in outline and solid, each with its own motion. They install one at a time or all
                    together with <Code>@plain/icons</Code>.
                  </>,
                  <>
                    Every component, block and screen now uses them. <Code>lucide-react</Code> is gone from the kit, so remove it if nothing else in your
                    project needs it.
                  </>,
                  <>
                    The MCP server has two more tools, <Code>search_icons</Code> and <Code>get_icon</Code>, and its install command covers icons.
                  </>,
                ]}
              />
              <p className="font-medium text-ink">Blocks and components</p>
              <List
                items={[
                  <>
                    <A href="/blocks/comments">Comments</A> is a new block: a conversation with the changes in between, and a box that keeps the text when
                    sending fails.
                  </>,
                  <>
                    <A href="/blocks/board">Board</A> is a new block: cards in columns that you drag with a mouse or a finger, or move with Alt and an
                    arrow key.
                  </>,
                  <>
                    <A href="/blocks/event-calendar">Event calendar</A> is a new block: a month, a week and a list, with events you can drag to another
                    day or time.
                  </>,
                  <>
                    <A href="/blocks/plan-picker">Plan picker</A> is a new block: plans by month or by year, with a summary before anything changes.
                  </>,
                  <>
                    <A href="/blocks/detail-panel">Detail panel</A> links to the item&apos;s own page with <Code>href</Code>, and exports its fields as{" "}
                    <Code>DetailFields</Code>. Long values wrap, and <Code>label</Code> replaces an id nobody reads.
                  </>,
                  <>
                    <A href="/blocks/app-shell">App shell</A> takes <Code>flush</Code>, for a page that runs to the edges, and <Code>counts</Code>, for live
                    numbers in the sidebar. Board and Calendar are in its sample menu.
                  </>,
                  <>
                    <A href="/blocks/filter-table">Table with filters</A> can be controlled with <Code>issues</Code>, opens a row with{" "}
                    <Code>onOpen</Code>, and fits the space it is in, not the window.
                  </>,
                  <>
                    <A href="/blocks/sign-in">Sign in</A> takes <Code>defaultEmail</Code>.
                  </>,
                  <>
                    In <A href="/components/data-table">Data table</A>, a column&apos;s <Code>cell</Code> also gets every row in the order shown.
                  </>,
                  <>
                    <A href="/blocks/analytics">Analytics</A> takes a <Code>title</Code>, a metric can be <Code>running</Code> so its line adds up over
                    the range, and <Code>Breakdown</Code> takes a <Code>format</Code>.
                  </>,
                ]}
              />
              <p className="font-medium text-ink">Fixed</p>
              <List
                items={[
                  <>
                    In a project where <Code>shadcn init</Code> had written its own colours, those won over Plain&apos;s in the sidebar, the charts and
                    other parts. Add <Code>@plain/tokens</Code> again to get the fix.
                  </>,
                  <>
                    <A href="/components/badge">Badge</A> with <Code>asChild</Code> threw an error. It can be a link now.
                  </>,
                ]}
              />
              <p className="font-medium text-ink">Site</p>
              <List
                items={[
                  <>
                    The <A href="/showcase">showcase</A> has its first app: Owed, an invoice tracker you can use in the page.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          id: "v0-5",
          title: "0.5, December 2026",
          body: (
            <>
              <p className="font-medium text-ink">The first {V05.length} blocks</p>
              <p>
                {V05.map((name, n) => (
                  <span key={name}>
                    {n > 0 && ", "}
                    <A href={`/blocks/${name}`}>{name === "filter-table" ? "Table with filters" : findBlock(name)?.title}</A>
                  </span>
                ))}
                .
              </p>
              <List
                items={[
                  <>
                    <A href="/blocks">Blocks</A> are parts of an app built from the components. They are free and install the same way.
                  </>,
                  "Each block page shows it at desktop, tablet and phone width.",
                  <>
                    The MCP server has two new tools, <Code>list_blocks</Code> and <Code>get_block</Code>, and its install command covers blocks.
                    Each block page is also markdown at <Code>/blocks/&lt;name&gt;.md</Code>.
                  </>,
                ]}
              />
              <p className="font-medium text-ink">Kit</p>
              <List
                items={[
                  <>
                    <A href="/components/composer">Composer</A> is a new component: the box people write a message in.
                  </>,
                  <>
                    Data table takes <Code>selected</Code>, so you can control the ticked rows.
                  </>,
                  "Sidebar holds its icons still when it collapses, fades the labels, and keeps an avatar in view on the rail.",
                ]}
              />
              <p className="font-medium text-ink">Site</p>
              <List items={["The sidebar has a Blocks section, and only the section you are in starts open."]} />
            </>
          ),
        },
        {
          id: "v0-4",
          title: "0.4, December 2026",
          body: (
            <>
              <p className="font-medium text-ink">An MCP server</p>
              <List
                items={[
                  <>
                    Plain has its own <A href="/docs/mcp">MCP server</A> at <Code>{MCP_URL}</Code>. A coding agent can list and search the
                    components, read the props, usage and source of each, get the install command, and read the design rules and tokens.
                  </>,
                  <>
                    <Code>/llms.txt</Code>, and every component page as markdown at <Code>/components/&lt;name&gt;.md</Code>.
                  </>,
                  "The bar above each component preview opens the component in Claude, ChatGPT, Cursor, Gemini or v0, connects the MCP server, and copies the code, the install command, a prompt or the page.",
                ]}
              />
              <p className="font-medium text-ink">Kit</p>
              <List
                items={[
                  <>
                    The four preset accents and the <Code>data-brand</Code> attribute are gone. <Code>--brand</Code> is still there, ink by
                    default, for an accent of your own. <A href="/docs/theming#accent">Theming</A> shows how to set it.
                  </>,
                ]}
              />
              <p className="font-medium text-ink">Site</p>
              <List
                items={[
                  "A whole card on the components page opens that component.",
                  "A section title in the sidebar opens its first page. The arrow beside it opens and closes the list.",
                ]}
              />
            </>
          ),
        },
        {
          id: "v0-3",
          title: "0.3, December 2026",
          body: (
            <>
              <p className="font-medium text-ink">
                {ADDED["0.3"].length} new components, {ADDED["0.1"].length + ADDED["0.2"].length + ADDED["0.3"].length} in all
              </p>
              <Names of="0.3" />
              <p className="font-medium text-ink">Kit</p>
              <List
                items={[
                  "Combobox, Autocomplete, Number field and Meter are built on Base UI, because Radix has no part for them. Everything else stays on Radix.",
                  "Sidebar has a nested list, SidebarMenuSub.",
                  "Input exports the classes for a field that wraps other things, used by Input group, Search field and Tag input.",
                ]}
              />
              <p className="font-medium text-ink">Site</p>
              <List
                items={[
                  <>
                    A <A href="/design-system">design system</A> section, with a page each for colour, type, spacing, radius, shadows,
                    motion, icons, focus and layers.
                  </>,
                  <>
                    An <A href="/docs/accessibility">accessibility</A> guide.
                  </>,
                  "One sidebar for the docs, the design system and every component, with sections that open and close.",
                  "The frame lines, the grid behind page headers and the dots behind previews are gone.",
                ]}
              />
            </>
          ),
        },
        {
          id: "v0-2",
          title: "0.2, December 2026",
          body: (
            <>
              <p className="font-medium text-ink">{ADDED["0.2"].length} new components</p>
              <Names of="0.2" />
              <p className="font-medium text-ink">Site</p>
              <List
                items={[
                  "Docs moved to their own pages, with search on ⌘K.",
                  "Every component has a page with a live preview, its code, props and source.",
                  "The Tokens page became Theming and Dark mode in the docs.",
                ]}
              />
            </>
          ),
        },
        {
          id: "v0-1",
          title: "0.1, December 2026",
          body: (
            <>
              <p className="font-medium text-ink">First release</p>
              <List items={["The token file, with light and dark values, four accents and two densities.", "The shadcn registry."]} />
              <Names of="0.1" />
            </>
          ),
        },
      ]}
    />
  );
}
