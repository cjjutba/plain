"use client";

import { useEffect, useRef, useState } from "react";

import { ActivityFeed } from "@/components/blocks/activity-feed";
import { AgentSteps, type AgentStep } from "@/components/blocks/agent-steps";
import { Analytics } from "@/components/blocks/analytics";
import { ApiKeys } from "@/components/blocks/api-keys";
import { AppShell, type AppShellLayout } from "@/components/blocks/app-shell";
import { ApprovalCard } from "@/components/blocks/approval-card";
import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout";
import { Billing } from "@/components/blocks/billing";
import { Board } from "@/components/blocks/board";
import { ChatComposer } from "@/components/blocks/chat-composer";
import { ChatThread, type ChatMessage } from "@/components/blocks/chat-thread";
import { CheckEmail } from "@/components/blocks/check-email";
import { Comments } from "@/components/blocks/comments";
import { CreateWorkspace } from "@/components/blocks/create-workspace";
import { DangerZone } from "@/components/blocks/danger-zone";
import { DetailPanel, type Detail } from "@/components/blocks/detail-panel";
import { EmailSignIn } from "@/components/blocks/email-sign-in";
import { EventCalendar } from "@/components/blocks/event-calendar";
import { FilterTable } from "@/components/blocks/filter-table";
import { ForgotPassword } from "@/components/blocks/forgot-password";
import { NotificationPanel } from "@/components/blocks/notification-panel";
import { PageHeader } from "@/components/blocks/page-header";
import { PlanPicker } from "@/components/blocks/plan-picker";
import { ProviderButtons } from "@/components/blocks/provider-buttons";
import { SettingsGroup } from "@/components/blocks/settings-group";
import { SetupChecklist } from "@/components/blocks/setup-checklist";
import { SignIn } from "@/components/blocks/sign-in";
import { SignUp } from "@/components/blocks/sign-up";
import { TeamMembers } from "@/components/blocks/team-members";
import { VerifyCode } from "@/components/blocks/verify-code";
import { ArchiveIcon } from "@/components/icons/archive";
import { LayoutIcon } from "@/components/icons/layout";
import { PlusIcon } from "@/components/icons/plus";
import { ShareIcon } from "@/components/icons/share";
import { TrashIcon } from "@/components/icons/trash";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@/components/ui/empty-state";
import { toast } from "@/components/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const LAYOUTS: { value: AppShellLayout; label: string }[] = [
  { value: "flat", label: "Flat" },
  { value: "inset", label: "Inset" },
  { value: "floating", label: "Floating" },
  { value: "island", label: "Island" },
];

function AppShellDemo() {
  const [layout, setLayout] = useState<AppShellLayout>("flat");
  const [current, setCurrent] = useState("/projects");
  const title = current.slice(1, 2).toUpperCase() + current.slice(2);
  return (
    <AppShell
      layout={layout}
      title={title}
      current={current}
      onNavigate={setCurrent}
      onSearch={() => toast("Open your command menu here")}
      actions={<Button onClick={() => toast("Your main action goes here")}>New</Button>}
    >
      <EmptyState className="min-h-full">
        <EmptyStateIcon>
          <LayoutIcon />
        </EmptyStateIcon>
        <EmptyStateTitle>Your page goes here</EmptyStateTitle>
        <EmptyStateDescription>Try the four layouts, collapse the sidebar, or make the window narrow.</EmptyStateDescription>
        <EmptyStateActions>
          <ToggleGroup type="single" aria-label="Layout" value={layout} onValueChange={(v) => v && setLayout(v as AppShellLayout)}>
            {LAYOUTS.map((l) => (
              <ToggleGroupItem key={l.value} value={l.value}>
                {l.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </EmptyStateActions>
      </EmptyState>
    </AppShell>
  );
}

/* A block that is not a whole window sits on the page with room around it. */
function OnPage({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <main className="min-h-dvh bg-page p-4 sm:p-8">
      <div className={`mx-auto ${className}`}>{children}</div>
    </main>
  );
}

/* A small card in the middle of the window, the way a sign in page has it. */
function InMiddle({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-page p-4">
      <div className={`w-full ${className}`}>{children}</div>
    </main>
  );
}

/** Stands in for a server. */
const later = (ms = 900) => new Promise<void>((done) => setTimeout(done, ms));

function PageHeaderDemo() {
  const [current, setCurrent] = useState("/issues");
  return (
    <PageHeader
      title="Website redesign"
      description="New marketing pages and a faster checkout, live by the end of January."
      status={<Badge variant="ok">On track</Badge>}
      back={{ label: "Projects", href: "/projects" }}
      action={{ label: "New issue", icon: <PlusIcon />, onSelect: () => toast("Your main action goes here") }}
      actions={[
        { label: "Share", icon: <ShareIcon />, onSelect: () => toast("Share") },
        { label: "Archive", icon: <ArchiveIcon />, onSelect: () => toast("Archive") },
        { label: "Delete", icon: <TrashIcon />, onSelect: () => toast("Ask first, then delete"), destructive: true },
      ]}
      tabs={[
        { label: "Overview", href: "/overview" },
        { label: "Issues", href: "/issues", count: 12 },
        { label: "Files", href: "/files", count: 4 },
        { label: "Activity", href: "/activity" },
        { label: "Settings", href: "/settings" },
      ]}
      current={current}
      onNavigate={(href) => href !== "/projects" && setCurrent(href)}
    />
  );
}

function ChatComposerDemo() {
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <ChatComposer
      busy={busy}
      onSend={() => {
        setBusy(true);
        timer.current = setTimeout(() => setBusy(false), 5000);
      }}
      onStop={() => {
        clearTimeout(timer.current);
        setBusy(false);
      }}
    />
  );
}

let made = 0;

const STATUSES = [
  { value: "todo", label: "To do" },
  { value: "doing", label: "In progress" },
  { value: "done", label: "Done" },
];
const PEOPLE = [
  { value: "maya", label: "Maya Chen" },
  { value: "jonas", label: "Jonas Weber" },
  { value: "priya", label: "Priya Nair" },
];

function issue(id: string, title: string, text: string, status: string, owner: string, due: string): Detail {
  return {
    id,
    title,
    text,
    fields: [
      { id: "status", label: "Status", value: status, options: STATUSES },
      { id: "owner", label: "Owner", value: owner, options: PEOPLE },
      { id: "due", label: "Due", value: due, mono: true },
    ],
  };
}

const ISSUES = [
  issue("PLN-42", "Export fails for accounts with no invoices", "The date range comes back null when the workspace is empty, and the export stops with a 500.", "doing", "maya", "2027-01-08"),
  issue("PLN-41", "Webhook retries stop after the third try", "We promise five in the docs. Either retry five times or fix the page.", "todo", "priya", "2027-01-12"),
  issue("PLN-40", "Seat count lags behind invites", "Accepting an invite does not update the count until the next day.", "done", "jonas", "2026-12-21"),
  issue("PLN-39", "Dark mode flashes on first load", "The page paints light for a moment before the saved mode is read.", "done", "maya", "2026-12-18"),
];

function DetailPanelDemo() {
  const [issues, setIssues] = useState(ISSUES);
  /* Open on a wide window only, so a phone starts on the list and not on a sheet. */
  const [openId, setOpenId] = useState<string | null>(null);
  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) queueMicrotask(() => setOpenId("PLN-42"));
  }, []);
  const at = issues.findIndex((i) => i.id === openId);
  return (
    <div className="flex h-dvh bg-page text-[length:var(--fs-ui)]">
      <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6">
        <h1 className="px-2 text-[17px] font-semibold tracking-[-0.015em]">Issues</h1>
        <ul className="mt-4">
          {issues.map((i) => (
            <li key={i.id} className="border-b border-line-soft">
              <button
                type="button"
                aria-current={i.id === openId || undefined}
                onClick={() => setOpenId(i.id)}
                className="flex w-full items-center gap-4 rounded-lg px-2 py-3 text-left outline-none hover:bg-hover focus-visible:bg-hover aria-[current=true]:bg-hover"
              >
                <span className="shrink-0 font-mono text-[12px] text-ink-2">{i.id}</span>
                <span className="min-w-0 flex-1 truncate font-medium">{i.title}</span>
                <span className="shrink-0 text-[13px] text-ink-2 max-sm:hidden">
                  {STATUSES.find((s) => s.value === i.fields[0].value)?.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </main>
      <DetailPanel
        item={issues[at] ?? null}
        onClose={() => setOpenId(null)}
        onPrevious={at > 0 ? () => setOpenId(issues[at - 1].id) : undefined}
        onNext={at < issues.length - 1 ? () => setOpenId(issues[at + 1].id) : undefined}
        onChange={async (itemId, fieldId, value) => {
          await later(300);
          setIssues((all) =>
            all.map((i) => (i.id === itemId ? { ...i, fields: i.fields.map((f) => (f.id === fieldId ? { ...f, value } : f)) } : i))
          );
        }}
      />
    </div>
  );
}

const STEPS: AgentStep[] = [
  { id: "1", title: "Searched invoices", note: "customer:northwind", state: "done", output: "INV-0040  $36  due Dec 10  overdue\nINV-0036  $36  due Nov 10  paid" },
  { id: "2", title: "Read the payment log", note: "INV-0040", state: "done", output: "Dec 10 09:02  charge failed: card_declined" },
  { id: "3", title: "Wrote a reminder", state: "done" },
];

/* Plays the steps one after another, then folds. */
function AgentStepsDemo() {
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (at >= STEPS.length) return;
    const timer = setTimeout(() => setAt(at + 1), 1400);
    return () => clearTimeout(timer);
  }, [at]);
  const steps = STEPS.map((step, n) =>
    n < at ? step : { ...step, state: n === at ? ("running" as const) : ("waiting" as const), output: undefined }
  );
  return (
    <div className="grid gap-6">
      <AgentSteps steps={steps} seconds={4} />
      {at >= STEPS.length && (
        <Button variant="outline" size="sm" className="w-fit" onClick={() => setAt(0)}>
          Play it again
        </Button>
      )}
    </div>
  );
}

const REPLY =
  "This is a demo, so there is no model behind it. In your app this text comes from your server, a few words at a time.\n\nScroll up while it writes and the page stays where you are. The arrow takes you back to the end.";

function ChatThreadDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "a", role: "user", text: "Northwind has not paid INV-0040. What happened?" },
    {
      id: "b",
      role: "assistant",
      before: <AgentSteps steps={STEPS} seconds={8} />,
      text: "Their card was declined on December 10, so the invoice is 12 days late. I wrote a reminder that asks for a new card. It goes to sam@northwind.dev.",
    },
    { id: "c", role: "user", text: "Good. Send it." },
    { id: "d", role: "assistant", before: <ApprovalCard onDecide={() => later(600)} />, text: "" },
  ]);
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => () => clearInterval(timer.current), []);

  function stop() {
    clearInterval(timer.current);
    setBusy(false);
  }

  function reply(before: ChatMessage[]) {
    clearInterval(timer.current);
    const id = `r${Date.now()}`;
    const words = REPLY.split(" ");
    let n = 0;
    setMessages(before);
    setBusy(true);
    timer.current = setInterval(() => {
      n += 1;
      /* The first beats are the wait for an answer. */
      if (n < 10) return;
      setMessages([...before, { id, role: "assistant", text: words.slice(0, n - 9).join(" ") }]);
      if (n - 9 >= words.length) stop();
    }, 70);
  }

  return (
    <div className="h-dvh bg-page">
      <ChatThread
        messages={messages}
        busy={busy}
        onRetry={messages.at(-1)?.id.startsWith("r") ? () => reply(messages.slice(0, -1)) : undefined}
      >
        <ChatComposer
          prompts={[]}
          placeholder="Reply"
          busy={busy}
          onStop={stop}
          onSend={({ text, files }) =>
            reply([...messages, { id: `u${Date.now()}`, role: "user", text: text || files.map((f) => f.name).join(", ") }])
          }
        />
      </ChatThread>
    </div>
  );
}

const DEMOS: Record<string, () => React.ReactNode> = {
  "app-shell": () => <AppShellDemo />,
  "page-header": () => (
    <OnPage className="max-w-[1040px]">
      <PageHeaderDemo />
    </OnPage>
  ),
  "sign-in": () => (
    <InMiddle className="max-w-[384px]">
      <SignIn
        logo={<span className="grid size-10 place-items-center rounded-xl bg-ink text-[15px] font-semibold text-page">A</span>}
        onSignIn={async () => {
          await later();
          return "That email and password don't match.";
        }}
        onProvider={() => later(1500)}
        forgotHref="#"
        signUpHref="#"
      />
    </InMiddle>
  ),
  "verify-code": () => (
    <InMiddle className="max-w-[400px]">
      <VerifyCode
        onVerify={async (code) => {
          await later();
          if (code !== "123456") return "That code is wrong. In this demo it is 123456.";
        }}
        onResend={() => later()}
        onChangeEmail={() => toast("Go back to the email step here")}
      />
    </InMiddle>
  ),
  "provider-buttons": () => (
    <InMiddle className="max-w-[360px]">
      <ProviderButtons
        providers={["google", "apple", "microsoft", "github", "passkey", "sso"]}
        onProvider={async (provider) => {
          await later();
          if (provider === "sso") return "No company sign in is set up for this demo.";
        }}
      />
    </InMiddle>
  ),
  "email-sign-in": () => (
    <InMiddle className="max-w-[384px]">
      <EmailSignIn
        logo={<span className="grid size-10 place-items-center rounded-xl bg-ink text-[15px] font-semibold text-page">A</span>}
        onEmail={async () => {
          await later();
          toast("Show the code step here");
        }}
        onProvider={() => later(1500)}
        signUpHref="#"
      />
    </InMiddle>
  ),
  "sign-up": () => (
    <InMiddle className="max-w-[400px]">
      <SignUp
        onSignUp={async ({ email }) => {
          await later();
          return { field: "email", message: `${email} already has an account. Sign in instead.` };
        }}
        onProvider={() => later(1500)}
        signInHref="#"
        termsHref="#"
        privacyHref="#"
      />
    </InMiddle>
  ),
  "forgot-password": () => (
    <InMiddle className="max-w-[400px]">
      <ForgotPassword
        onSend={async () => {
          await later();
          toast("Show Check your email here");
        }}
        signInHref="#"
      />
    </InMiddle>
  ),
  "check-email": () => (
    <InMiddle className="max-w-[400px]">
      <CheckEmail email="you@gmail.com" onResend={() => later()} onChangeEmail={() => toast("Go back to the email step here")} />
    </InMiddle>
  ),
  "auth-layout": () => (
    <AuthLayout title="Sign in to Acme" action={<AuthLink href="#">Help</AuthLink>} homeHref="#" termsHref="#" privacyHref="#">
      <EmailSignIn onEmail={() => later()} signUpHref="#" />
    </AuthLayout>
  ),
  "settings-group": () => (
    <OnPage className="max-w-[680px]">
      <SettingsGroup onSave={() => later(500)} />
    </OnPage>
  ),
  billing: () => (
    <OnPage className="max-w-[800px]">
      <Billing onChangePlan={() => toast("Open your plans here")} onUpdateCard={() => toast("Open your payment provider here")} />
    </OnPage>
  ),
  "api-keys": () => (
    <OnPage className="max-w-[680px]">
      <ApiKeys
        onCreate={async (name) => {
          await later(600);
          made += 1;
          const last4 = `de${String(made).padStart(2, "0")}`;
          return { key: { id: `demo-${made}`, name, last4, created: "2026-12-22" }, secret: `sample_key_this_is_only_a_demo_${last4}` };
        }}
      />
    </OnPage>
  ),
  "setup-checklist": () => (
    <OnPage className="max-w-[560px]">
      <SetupChecklist onAction={() => later(500)} />
    </OnPage>
  ),
  "activity-feed": () => (
    <OnPage className="max-w-[680px]">
      <ActivityFeed />
    </OnPage>
  ),
  "chat-composer": () => (
    <InMiddle className="max-w-[680px]">
      <ChatComposerDemo />
    </InMiddle>
  ),
  "detail-panel": () => <DetailPanelDemo />,
  "notification-panel": () => (
    <div className="min-h-dvh bg-page">
      <div className="flex h-14 items-center justify-between border-b border-line px-4 sm:px-6">
        <span className="text-[15px] font-semibold tracking-[-0.01em]">Acme</span>
        <NotificationPanel
          defaultOpen
          onOpenItem={(item) => toast(`Go to ${item.what ?? item.who}`)}
          onSettings={() => toast("Go to the notification settings")}
        />
      </div>
    </div>
  ),
  "create-workspace": () => (
    <InMiddle className="max-w-[448px]">
      <CreateWorkspace
        onCheck={async (slug) => {
          await later(400);
          return slug !== "acme";
        }}
        onCreate={async ({ name }) => {
          await later();
          toast.success(`${name} is ready`);
        }}
      />
    </InMiddle>
  ),
  board: () => (
    <main className="flex h-dvh flex-col bg-page">
      <Board onMove={() => later(300)} onOpen={() => toast("Open the card here")} className="min-h-0 flex-1 p-4 sm:p-6" />
    </main>
  ),
  "event-calendar": () => (
    <main className="flex h-dvh flex-col bg-page">
      <EventCalendar
        onMove={() => later(300)}
        onOpen={() => toast("Open the event here")}
        onPick={(span) => toast("Open your form for a new event here", { description: span.start.replace("T", " at ") })}
        className="flex-1 p-4 sm:p-6"
      />
    </main>
  ),
  comments: () => (
    <OnPage className="max-w-[640px]">
      <Comments onSend={() => later(500)} />
    </OnPage>
  ),
  "plan-picker": () => (
    <OnPage className="max-w-[1000px]">
      <PlanPicker onChange={() => later()} />
    </OnPage>
  ),
  "danger-zone": () => (
    <OnPage className="max-w-[680px]">
      <DangerZone
        onConfirm={async () => {
          await later();
          toast("Done. This is a demo, so nothing was deleted.");
        }}
      />
    </OnPage>
  ),
  analytics: () => (
    <OnPage className="max-w-[1040px]">
      <Analytics />
    </OnPage>
  ),
  "chat-thread": () => <ChatThreadDemo />,
  "agent-steps": () => (
    <OnPage className="max-w-[560px]">
      <AgentStepsDemo />
    </OnPage>
  ),
  "approval-card": () => (
    <OnPage className="max-w-[560px]">
      <div className="grid gap-4">
        <ApprovalCard onDecide={() => later(600)} />
        <ApprovalCard
          title="Delete 12 old branches?"
          description="They are merged, and the oldest is from March."
          details={[]}
          command="git push origin --delete $(git branch -r --merged main | grep old/)"
          allowLabel="Delete branches"
          denyLabel="Keep them"
          alwaysLabel="Always allow this command"
          destructive
          onDecide={() => later(600)}
        />
      </div>
    </OnPage>
  ),
  "team-members": () => (
    <OnPage className="max-w-[680px]">
      <TeamMembers onInvite={(m) => toast.success("Invite sent", { description: m.email })} onResend={() => toast.success("Invite sent again")} />
    </OnPage>
  ),
  "filter-table": () => (
    <OnPage className="max-w-[1040px]">
      <FilterTable />
    </OnPage>
  ),
};

/** The live block, for /view/<name>. */
export function BlockDemo({ name }: { name: string }) {
  return DEMOS[name]?.() ?? null;
}
