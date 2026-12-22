"use client";

import { Fragment, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { AskScreen } from "@/components/screens/ask-screen";
import { BoardScreen } from "@/components/screens/board-screen";
import { CalendarScreen, type TeamEvent } from "@/components/screens/calendar-screen";
import { ChatScreen, TURNS, type Turn } from "@/components/screens/chat-screen";
import { CheckEmailScreen } from "@/components/screens/check-email-screen";
import { EmailSignInScreen } from "@/components/screens/email-sign-in-screen";
import { ForgotPasswordScreen } from "@/components/screens/forgot-password-screen";
import { InboxScreen, ITEMS } from "@/components/screens/inbox-screen";
import { ISSUE, IssueDetailScreen } from "@/components/screens/issue-detail-screen";
import { COMMENTS, ISSUES, IssuesScreen } from "@/components/screens/issues-screen";
import { OnboardingScreen } from "@/components/screens/onboarding-screen";
import { OverviewScreen } from "@/components/screens/overview-screen";
import { PlansScreen } from "@/components/screens/plans-screen";
import { ProjectsScreen, type Project } from "@/components/screens/projects-screen";
import { SettingsScreen } from "@/components/screens/settings-screen";
import { SignInScreen } from "@/components/screens/sign-in-screen";
import { SignUpScreen } from "@/components/screens/sign-up-screen";
import { SplitSignInScreen } from "@/components/screens/split-sign-in-screen";
import { StatusScreen, type StatusKind } from "@/components/screens/status-screen";
import { toast } from "@/components/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

/** Stands in for a server. */
const later = (ms = 900) => new Promise<void>((done) => setTimeout(done, ms));

/*
 * The screens are one small app. A link in one of them goes to the next
 * inside the same window, so the frame on a screen's page is that app too.
 */
const ROUTES: Record<string, string> = {
  "/overview": "/view/overview-screen",
  "/inbox": "/view/inbox-screen",
  "/issues": "/view/issues-screen",
  "/board": "/view/board-screen",
  "/projects": "/view/projects-screen",
  "/calendar": "/view/calendar-screen",
  "/ask": "/view/ask-screen",
  "/members": "/view/settings-screen?page=members",
  "/settings": "/view/settings-screen",
  "/settings/billing": "/view/settings-screen?page=billing",
  "/plans": "/view/plans-screen",
  "/sign-in": "/view/sign-in-screen",
  "/welcome": "/view/onboarding-screen",
};

function useGo() {
  const router = useRouter();
  return (href: string) => {
    if (href.startsWith("/ask/")) return router.push("/view/chat-screen");
    if (href.startsWith("/issues/")) return router.push(`/view/issue-detail-screen?id=${href.slice(8)}`);
    /* A project is its issues. */
    if (href.startsWith("/projects/")) return router.push("/view/issues-screen");
    if (href === "#") return;
    /* Anything else is a page the demo does not have, which has a screen too. */
    router.push(ROUTES[href] ?? "/view/status-screen");
  };
}

const search = () => toast("Open your command menu here");

/*
 * Stands in for a database, until the page reloads. The screens share this
 * module, so what you change in one of them is there in the next.
 */
let issues = ISSUES;
let comments = COMMENTS;
let inbox = ITEMS;
let projects: Project[] | undefined;
let events: TeamEvent[] | undefined;

/*
 * Next keeps a page you left and shows it again as it was. A new key each
 * time it hides makes the screen read the data above when you come back.
 */
function Fresh({ children }: { children: React.ReactNode }) {
  const [visit, setVisit] = useState(0);
  useEffect(() => () => setVisit((n) => n + 1), []);
  return <Fragment key={visit}>{children}</Fragment>;
}

/** Opens an item at the start on a wide window only, so a phone starts on the list. Null until it knows. */
function useWide() {
  const [wide, setWide] = useState<boolean | null>(null);
  useEffect(() => {
    queueMicrotask(() => setWide(window.matchMedia("(min-width: 1024px)").matches));
  }, []);
  return wide;
}

/* What was sent on the start page. The two screens share this module, so the chat can pick it up. */
let asked = "";

function OverviewDemo() {
  const go = useGo();
  return (
    <OverviewScreen
      onNavigate={go}
      onSearch={search}
      checklist={{ onAction: () => later(500) }}
      notifications={{
        onOpenItem: (item) => {
          const issue = issues.find((i) => i.title === item.what);
          go(issue ? `/issues/${issue.id}` : "/inbox");
        },
        onSettings: () => go("/settings"),
      }}
    />
  );
}

function IssuesDemo() {
  const wide = useWide();
  const go = useGo();
  return (
    <IssuesScreen
      key={String(wide)}
      defaultIssues={issues}
      defaultComments={comments}
      defaultOpenId={wide ? "PLN-142" : null}
      onChange={(next) => {
        issues = next;
      }}
      onComment={async (issue, text) => {
        await later(400);
        comments = [...comments, { id: `c${Date.now()}`, issue, who: "Jo Rivera", text, time: "Just now" }];
      }}
      onNavigate={go}
      onSearch={search}
    />
  );
}

function IssueDetailDemo() {
  const id = useSearchParams().get("id") ?? "PLN-142";
  const go = useGo();
  /* Read once, so a save here does not hand the screen a new issue. */
  const [issue] = useState(() => issues.find((i) => i.id === id));
  const [history] = useState(() => (id === "PLN-142" && comments === COMMENTS ? undefined : comments.filter((c) => c.issue === id)));
  if (!issue) return <StatusScreen title="This issue does not exist" homeHref="/issues" homeLabel="Go to the issues" onNavigate={go} />;

  const save = (part: Partial<(typeof ISSUES)[number]>) => {
    issues = issues.map((i) => (i.id === id ? { ...i, ...part } : i));
  };
  return (
    <IssueDetailScreen
      issue={{
        id,
        title: issue.title,
        text: issue.text,
        /* The list knows less about an issue than its page does. The rest is the sample's. */
        fields: ISSUE.fields
          .filter((f) => id === "PLN-142" || !["due", "created"].includes(f.id))
          .map((f) => (f.id === "status" ? { ...f, value: issue.status } : f.id === "assignee" ? { ...f, value: issue.assignee } : f)),
      }}
      defaultTasks={id === "PLN-142" ? undefined : []}
      defaultHistory={history}
      onField={async (field, value) => {
        await later(400);
        if (field === "status" || field === "assignee") save({ [field]: value });
      }}
      onEdit={async (next) => {
        await later(600);
        save(next);
      }}
      onComment={async (text) => {
        await later(400);
        comments = [...comments, { id: `c${Date.now()}`, issue: id, who: "Jo Rivera", text, time: "Just now" }];
      }}
      onDelete={async () => {
        await later(600);
        issues = issues.filter((i) => i.id !== id);
        toast(`${id} is deleted`);
        go("/issues");
      }}
      onNavigate={go}
      onSearch={search}
    />
  );
}

function InboxDemo() {
  const wide = useWide();
  const go = useGo();
  return (
    <InboxScreen
      key={String(wide)}
      defaultItems={inbox}
      defaultOpenId={wide ? "7" : null}
      onChange={(next) => {
        inbox = next;
      }}
      onReply={async (item, text) => {
        await later(400);
        const reply = { id: `r${Date.now()}`, who: "Jo Rivera", text, time: "Just now" };
        inbox = inbox.map((i) => (i.id === item ? { ...i, thread: [...(i.thread ?? []), reply] } : i));
      }}
      onNavigate={go}
      onSearch={search}
    />
  );
}

function BoardDemo() {
  const go = useGo();
  return (
    <BoardScreen
      defaultIssues={issues}
      defaultComments={comments}
      onChange={(next) => {
        issues = next;
      }}
      onComment={async (issue, text) => {
        await later(400);
        comments = [...comments, { id: `c${Date.now()}`, issue, who: "Jo Rivera", text, time: "Just now" }];
      }}
      onNavigate={go}
      onSearch={search}
    />
  );
}

function CalendarDemo() {
  const go = useGo();
  return (
    <CalendarScreen
      defaultEvents={events}
      onChange={(next) => {
        events = next;
      }}
      onNavigate={go}
      onSearch={search}
    />
  );
}

function ProjectsDemo() {
  const go = useGo();
  return (
    <ProjectsScreen
      defaultProjects={projects}
      onChange={(next) => {
        projects = next;
      }}
      onNavigate={go}
      onSearch={search}
    />
  );
}

function OnboardingDemo() {
  const go = useGo();
  return (
    <OnboardingScreen
      onCheck={async (slug) => {
        await later(400);
        return slug !== "acme";
      }}
      onCreate={() => later()}
      onUse={() => later(500)}
      onImport={() => later(1200)}
      onDone={() => go("/overview")}
      onSignOut={() => go("/sign-in")}
    />
  );
}

function PlansDemo() {
  const go = useGo();
  return <PlansScreen picker={{ onChange: () => later() }} onNavigate={go} />;
}

const KINDS: { value: StatusKind; label: string }[] = [
  { value: "not-found", label: "Not found" },
  { value: "error", label: "Error" },
  { value: "no-access", label: "No access" },
];

function StatusDemo() {
  const go = useGo();
  const router = useRouter();
  const [kind, setKind] = useState<StatusKind>("not-found");
  return (
    <>
      <StatusScreen
        key={kind}
        kind={kind}
        reference="9f2c-41ab"
        email="jo@acme.dev"
        helpHref="#"
        onBack={() => router.back()}
        onRetry={async () => {
          await later();
          throw new Error("Still down, to show what that looks like");
        }}
        onAsk={() => later()}
        onSwitch={() => go("/sign-in")}
        onNavigate={go}
      />
      {/* Not part of the screen. It shows the other two. */}
      <div className="fixed inset-x-0 bottom-6 flex justify-center">
        <ToggleGroup type="single" aria-label="Show" value={kind} onValueChange={(v) => v && setKind(v as StatusKind)}>
          {KINDS.map((k) => (
            <ToggleGroupItem key={k.value} value={k.value}>
              {k.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </>
  );
}

let made = 0;

function SettingsDemo() {
  const [current, setCurrent] = useState("/settings");
  const go = useGo();
  /* The Members link in the sidebar opens that page of the settings. */
  useEffect(() => {
    const page = new URLSearchParams(window.location.search).get("page");
    if (page) queueMicrotask(() => setCurrent(`/settings/${page}`));
  }, []);
  return (
    <SettingsScreen
      current={current}
      onNavigate={(href) => {
        if (href === "/members") setCurrent("/settings/members");
        else if (href.startsWith("/settings")) setCurrent(href);
        else go(href);
      }}
      onSearch={search}
      onSave={() => later(500)}
      members={{
        onInvite: (m) => toast.success("Invite sent", { description: m.email }),
        onResend: () => toast.success("Invite sent again"),
      }}
      billing={{
        onChangePlan: () => go("/plans"),
        onUpdateCard: () => toast("Open your payment provider here"),
      }}
      apiKeys={{
        onCreate: async (name) => {
          await later(600);
          made += 1;
          const last4 = `sc${String(made).padStart(2, "0")}`;
          return { key: { id: `demo-${made}`, name, last4, created: "2026-12-22" }, secret: `sample_key_this_is_only_a_demo_${last4}` };
        },
      }}
      danger={{
        onConfirm: async () => {
          await later();
          toast("Done. This is a demo, so nothing was deleted.");
        },
      }}
    />
  );
}

function AskDemo() {
  const go = useGo();
  return (
    <AskScreen
      onNavigate={go}
      onSearch={search}
      onSend={({ text, files }) => {
        asked = text || files.map((f) => f.name).join(", ");
        go("/ask/new");
      }}
    />
  );
}

const REPLY =
  "This is a demo, so there is no model behind it. In your app this text comes from your server, a few words at a time.\n\nScroll up while it writes and the page stays where you are. The arrow takes you back to the end.";
const SENT = "Sent. I will look at the payment log again when Sam adds a card, and tell you here.";
const KEPT = "I did not send it. The draft is saved in this chat if you want to change it first.";

function ChatDemo() {
  const go = useGo();
  const [turns, setTurns] = useState(TURNS);
  const [title, setTitle] = useState<string>();
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  function stop() {
    clearInterval(timer.current);
    setBusy(false);
  }

  /* Writes a reply a few words at a time, after a short wait. */
  const reply = useCallback((words: string[], wait: number) => {
    clearInterval(timer.current);
    const id = `r${Date.now()}`;
    let n = 0;
    setBusy(true);
    timer.current = setInterval(() => {
      n += 1;
      if (n < wait) return;
      const turn: Turn = { id, role: "assistant", text: words.slice(0, n - wait + 1).join(" ") };
      setTurns((all) => [...all.filter((t) => t.id !== id), turn]);
      if (n - wait + 1 < words.length) return;
      clearInterval(timer.current);
      setBusy(false);
    }, 60);
  }, []);

  useEffect(() => {
    if (asked) {
      const text = asked;
      asked = "";
      queueMicrotask(() => {
        setTitle(text);
        setTurns([{ id: "first", role: "user", text }]);
        reply(REPLY.split(" "), 12);
      });
    }
    return () => clearInterval(timer.current);
  }, [reply]);

  return (
    <ChatScreen
      title={title}
      turns={turns}
      busy={busy}
      onNavigate={go}
      onSearch={search}
      onStop={stop}
      onSend={({ text, files }) => {
        setTurns((all) => [...all, { id: `u${Date.now()}`, role: "user", text: text || files.map((f) => f.name).join(", ") }]);
        reply(REPLY.split(" "), 12);
      }}
      onDecide={async (turn, decision) => {
        await later(600);
        setTurns((all) => all.map((t) => (t.id === turn && t.approval ? { ...t, approval: { ...t.approval, decision } } : t)));
        reply((decision === "allowed" ? SENT : KEPT).split(" "), 8);
      }}
    />
  );
}

const DEMOS: Record<string, () => React.ReactNode> = {
  "overview-screen": () => <OverviewDemo />,
  "issues-screen": () => (
    <Fresh>
      <IssuesDemo />
    </Fresh>
  ),
  "settings-screen": () => <SettingsDemo />,
  "ask-screen": () => <AskDemo />,
  "chat-screen": () => <ChatDemo />,
  "sign-in-screen": () => <SignInDemo />,
  "email-sign-in-screen": () => <EmailSignInDemo />,
  "split-sign-in-screen": () => <SplitSignInDemo />,
  "sign-up-screen": () => <SignUpDemo />,
  "forgot-password-screen": () => <ForgotPasswordDemo />,
  "check-email-screen": () => <CheckEmailDemo />,
  "inbox-screen": () => (
    <Fresh>
      <InboxDemo />
    </Fresh>
  ),
  "issue-detail-screen": () => (
    <Suspense>
      <Fresh>
        <IssueDetailDemo />
      </Fresh>
    </Suspense>
  ),
  "board-screen": () => (
    <Fresh>
      <BoardDemo />
    </Fresh>
  ),
  "calendar-screen": () => (
    <Fresh>
      <CalendarDemo />
    </Fresh>
  ),
  "projects-screen": () => (
    <Fresh>
      <ProjectsDemo />
    </Fresh>
  ),
  "onboarding-screen": () => (
    <Fresh>
      <OnboardingDemo />
    </Fresh>
  ),
  "plans-screen": () => <PlansDemo />,
  "status-screen": () => <StatusDemo />,
};

/* The links around the sign in pages. They are plain links, so they stay in the frame. */
const AROUND = { homeHref: "#", helpHref: "#", termsHref: "#", privacyHref: "#" };
const FORGOT = "/view/forgot-password-screen";
const SIGN_UP = "/view/sign-up-screen";
const SIGN_IN = "/view/sign-in-screen";

async function checkCode(code: string) {
  await later();
  if (code !== "123456") return "That code is wrong. In this demo it is 123456.";
}

function EmailSignInDemo() {
  const go = useGo();
  return (
    <EmailSignInScreen
      onEmail={() => later()}
      onProvider={() => later(1200)}
      onVerify={checkCode}
      onDone={() => go("/overview")}
      signUpHref={SIGN_UP}
      {...AROUND}
    />
  );
}

function SplitSignInDemo() {
  const go = useGo();
  return (
    <SplitSignInScreen
      onSignIn={() => later()}
      onProvider={() => later(1200)}
      onDone={() => go("/overview")}
      forgotHref={FORGOT}
      signUpHref={SIGN_UP}
      {...AROUND}
    />
  );
}

function SignUpDemo() {
  const go = useGo();
  return (
    <SignUpScreen
      onSignUp={async ({ email }) => {
        await later();
        if (email === "jo@acme.dev") return { field: "email", message: "That email has an account. Sign in instead." };
      }}
      onProvider={() => later(1200)}
      onVerify={checkCode}
      onResend={() => later()}
      onDone={() => go("/welcome")}
      signInHref={SIGN_IN}
      {...AROUND}
    />
  );
}

function ForgotPasswordDemo() {
  return <ForgotPasswordScreen onSend={() => later()} signInHref={SIGN_IN} {...AROUND} />;
}

function CheckEmailDemo() {
  const router = useRouter();
  return (
    <CheckEmailScreen email="you@gmail.com" onResend={() => later()} onChangeEmail={() => router.push("/view/email-sign-in-screen")} {...AROUND} />
  );
}

function SignInDemo() {
  const go = useGo();
  return (
    <SignInScreen
      onSignIn={() => later()}
      onProvider={() => later(1200)}
      onVerify={checkCode}
      onResend={() => later()}
      onDone={() => go("/overview")}
      forgotHref={FORGOT}
      signUpHref={SIGN_UP}
      {...AROUND}
    />
  );
}

/** The live screen, for /view/<name>. */
export function ScreenDemo({ name }: { name: string }) {
  return DEMOS[name]?.() ?? null;
}
