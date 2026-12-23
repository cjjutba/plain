/*
 * The changelog before 1.0, when a release was an entry written by hand. It is
 * finished: every list and count is written out, so nothing added to the kit
 * later can change it. From 1.0 each release is a file in content/releases/.
 */
import { A, List, type DocSection } from "@/components/docs/page";
import { Code } from "@/components/site/frame";
import { findBlock } from "@/lib/blocks";
import { findComponent } from "@/lib/catalog";
import { findScreen } from "@/lib/screens";
import { MCP_URL } from "@/lib/site";

const V07_SCREENS = {
  "email-sign-in-screen": "Email first sign in",
  "split-sign-in-screen": "Split sign in",
  "sign-up-screen": "Sign up",
  "forgot-password-screen": "Forgot password",
  "check-email-screen": "Check your email",
};

const V07_BLOCKS = {
  "provider-buttons": "Provider buttons",
  "email-sign-in": "Email first sign in",
  "sign-up": "Sign up",
  "forgot-password": "Forgot password",
  "check-email": "Check your email",
  "auth-layout": "Auth layout",
};

const V06_SCREENS = {
  "overview-screen": "Overview",
  "issues-screen": "Issue list",
  "settings-screen": "Settings",
  "ask-screen": "AI start",
  "chat-screen": "AI chat",
  "sign-in-screen": "Sign in",
  "inbox-screen": "Inbox",
  "issue-detail-screen": "Issue page",
  "board-screen": "Board",
  "projects-screen": "Projects",
  "calendar-screen": "Calendar",
  "onboarding-screen": "Onboarding",
  "plans-screen": "Choose a plan",
  "status-screen": "Not found and errors",
};

const V05_BLOCKS = {
  "app-shell": "App shell",
  "page-header": "Page header",
  "detail-panel": "Detail panel",
  "notification-panel": "Notification panel",
  "sign-in": "Sign in",
  "verify-code": "Verify code",
  "settings-group": "Settings group",
  "team-members": "Team members",
  billing: "Billing and usage",
  "api-keys": "API keys",
  "danger-zone": "Danger zone",
  "create-workspace": "Create workspace",
  "setup-checklist": "Setup checklist",
  "filter-table": "Table with filters",
  "activity-feed": "Activity feed",
  analytics: "Analytics",
  "chat-composer": "Chat composer",
  "chat-thread": "Chat thread",
  "agent-steps": "Agent steps",
  "approval-card": "Approval card",
};

const V03_COMPONENTS = {
  "button-group": "Button group",
  toggle: "Toggle",
  field: "Field",
  "radio-group": "Radio group",
  slider: "Slider",
  "number-field": "Number field",
  "input-otp": "Input OTP",
  "input-group": "Input group",
  "search-field": "Search field",
  combobox: "Combobox",
  autocomplete: "Autocomplete",
  "tag-input": "Tag input",
  calendar: "Calendar",
  "date-picker": "Date picker",
  "file-upload": "File upload",
  form: "Form",
  "alert-dialog": "Alert dialog",
  "hover-card": "Hover card",
  drawer: "Drawer",
  "context-menu": "Context menu",
  pagination: "Pagination",
  "navigation-menu": "Navigation menu",
  menubar: "Menubar",
  stepper: "Stepper",
  table: "Table",
  "data-table": "Data table",
  spinner: "Spinner",
  progress: "Progress",
  meter: "Meter",
  "empty-state": "Empty state",
  stat: "Stat",
  timeline: "Timeline",
  "tree-view": "Tree view",
  carousel: "Carousel",
  resizable: "Resizable",
};

const V02_COMPONENTS = {
  "copy-button": "Copy button",
  "toggle-group": "Toggle group",
  kbd: "Kbd",
  sheet: "Sheet",
  popover: "Popover",
  command: "Command menu",
  toast: "Toast",
  breadcrumb: "Breadcrumb",
  sidebar: "Sidebar",
  card: "Card",
  alert: "Alert",
  accordion: "Accordion",
  collapsible: "Collapsible",
  "code-block": "Code block",
  skeleton: "Skeleton",
  separator: "Separator",
  "scroll-area": "Scroll area",
};

const V01_COMPONENTS = {
  button: "Button",
  input: "Input",
  textarea: "Textarea",
  label: "Label",
  select: "Select",
  checkbox: "Checkbox",
  switch: "Switch",
  dialog: "Dialog",
  "dropdown-menu": "Dropdown menu",
  tooltip: "Tooltip",
  tabs: "Tabs",
  badge: "Badge",
  avatar: "Avatar",
};

const FIND = { components: findComponent, blocks: findBlock, screens: findScreen };

/** A sentence of what a release added. A name that has left the kit since then stays, without its link. */
function Added({ section, items }: { section: keyof typeof FIND; items: Record<string, string> }) {
  return (
    <p>
      {Object.entries(items).map(([name, title], n) => (
        <span key={name}>
          {n > 0 && ", "}
          {FIND[section](name) ? <A href={`/${section}/${name}`}>{title}</A> : title}
        </span>
      ))}
      .
    </p>
  );
}

export const HISTORY: (DocSection & { version: string })[] = [
  {
    version: "0.7.0",
    id: "v0-7",
    title: "0.7, December 2026",
    body: (
      <>
        <p className="font-medium text-ink">Five more ways in</p>
        <Added section="screens" items={V07_SCREENS} />
        <p className="font-medium text-ink">Six new blocks</p>
        <Added section="blocks" items={V07_BLOCKS} />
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
    version: "0.6.0",
    id: "v0-6",
    title: "0.6, December 2026",
    body: (
      <>
        <p className="font-medium text-ink">The first fourteen screens</p>
        <Added section="screens" items={V06_SCREENS} />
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
    version: "0.5.0",
    id: "v0-5",
    title: "0.5, December 2026",
    body: (
      <>
        <p className="font-medium text-ink">The first 20 blocks</p>
        <Added section="blocks" items={V05_BLOCKS} />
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
    version: "0.4.0",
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
    version: "0.3.0",
    id: "v0-3",
    title: "0.3, December 2026",
    body: (
      <>
        <p className="font-medium text-ink">
          35 new components, 65 in all
        </p>
        <Added section="components" items={V03_COMPONENTS} />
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
    version: "0.2.0",
    id: "v0-2",
    title: "0.2, December 2026",
    body: (
      <>
        <p className="font-medium text-ink">17 new components</p>
        <Added section="components" items={V02_COMPONENTS} />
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
    version: "0.1.0",
    id: "v0-1",
    title: "0.1, December 2026",
    body: (
      <>
        <p className="font-medium text-ink">First release</p>
        <List items={["The token file, with light and dark values, four accents and two densities.", "The shadcn registry."]} />
        <Added section="components" items={V01_COMPONENTS} />
      </>
    ),
  },
];
