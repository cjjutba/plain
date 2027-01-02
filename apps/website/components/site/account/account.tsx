"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { BookmarkIcon } from "@/components/icons/bookmark";
import { SparklesIcon } from "@/components/icons/sparkles";
import { SettingsIcon } from "@/components/icons/settings";
import { KeyIcon } from "@/components/icons/key";
import { DownloadIcon } from "@/components/icons/download";
import { CreditCardIcon } from "@/components/icons/credit-card";
import { HomeLink } from "@/components/site/home-link";
import { useKeepInRow } from "@/components/site/keep-in-row";
import { ItemCards } from "@/components/site/item/item-cards";
import { ProBadge } from "@/components/site/pro-badge";
import { ProPicture } from "@/components/site/pro-picture";
import { Thumb } from "@/components/site/thumb";
import { Button } from "@/components/ui/button";
import { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";
import { WHOLE_PAGES } from "@/lib/ahead";
import { later } from "@/lib/later";
import type { Entry } from "@/lib/library";
import { itemOf } from "@/lib/list-item";
import type { Mode } from "@/lib/look";
import type { Pictures } from "@/lib/pro";
import { useHeld } from "@/lib/use-list-params";
import { cn } from "@/lib/utils";

import { call, type Account as Person } from "./api";
import { Box, BoxTitle, PAGE, TextButton } from "./box";
import type { Product } from "./pro";
import { DownloadList, News, Profile, type Downloads, type Latest } from "./sections";
import { keep, savedNow, useChosen } from "./saves";
import { keepFace } from "./face";
import { forgetWho, signOut } from "./who";

/* Most visits need none of these. */
const ProTab = later(() => import("./pro").then((m) => m.ProTab));
const FindWindow = later(() => import("./windows").then((m) => m.FindWindow));
const DeleteWindow = later(() => import("./windows").then((m) => m.DeleteWindow));

const TABS = [
  { id: "news", label: "What's new", text: "The products added last.", Drawn: SparklesIcon },
  { id: "saved", label: "Saved", text: "What you bookmarked.", Drawn: BookmarkIcon },
  { id: "pro", label: "License", text: "Your key and how to install with it.", Drawn: KeyIcon },
  { id: "billing", label: "Billing", text: "Your plan and receipts.", Drawn: CreditCardIcon },
  { id: "downloads", label: "Downloads", text: "Files and addresses to take with you.", Drawn: DownloadIcon },
  { id: "settings", label: "Settings", text: "Who you are here, emails and privacy.", Drawn: SettingsIcon },
] as const;
type Tab = (typeof TABS)[number]["id"];

/* Beside the page where there is room, and above it where there is not. The arrow keys follow. */
const WIDE = "(min-width: 64rem)";
const onWide = (tell: () => void) => {
  const query = window.matchMedia?.(WIDE);
  query?.addEventListener("change", tell);
  return () => query?.removeEventListener("change", tell);
};
const useWide = () => useSyncExternalStore(onWide, () => window.matchMedia?.(WIDE).matches ?? false, () => false);
type State = { person: Person } | { error: string } | "loading" | "deleted";

/** The link from the email that moves a purchase here: /account#claim=... */
async function claimFromAddress() {
  const token = new URLSearchParams(window.location.hash.slice(1)).get("claim");
  if (!token) return undefined;
  /* It works once, so it leaves the address before it is used. */
  window.history.replaceState(null, "", "/account");
  const answer = await call("account/claim", "POST", { token });
  return { ...answer, link: `/account#claim=${token}` };
}

export function Account({ products, latest, downloads }: { products: Product[]; latest: Latest[]; downloads: Downloads }) {
  const wide = useWide();
  const chosen = useChosen();
  const [now, setNow] = useState<State>("loading");
  const [tab, setTab] = useState<Tab | null>(null);
  /* On a phone the row is wider than the page. It is there once the account is. */
  const row = useKeepInRow<HTMLDivElement>("[aria-selected=true]", `${typeof now} ${tab}`);

  const router = useRouter();
  const load = useCallback(async () => {
    /* The window to sign in opens over the library. In place of this address, because Back would only lead here and there again. */
    const signIn = (next: string) => {
      forgetWho();
      /* They went to another page before the answer came. */
      if (window.location.pathname !== "/account") return;
      router.replace(`/signin?next=${encodeURIComponent(next).replaceAll("%2F", "/")}`);
    };
    const claimed = await claimFromAddress();
    /* Someone who isn't signed in here comes back with the link still in the address. */
    if (claimed?.status === 401) return signIn(claimed.link);
    const answer = await call<Person>("account");
    if (answer.status === 401) return signIn(`/account${window.location.hash}`);
    if (!answer.ok) return setNow({ error: answer.error });
    setNow({ person: answer.data });
    keepFace(answer.data);
    /* The header can have been drawn before the server said who this is. */
    forgetWho();
    if (claimed?.ok) toast.success("Pro is on this account now", { id: "claim" });
    else if (claimed && !claimed.ok) toast.error(claimed.error, { id: "claim" });
  }, [router]);

  useEffect(() => {
    /* The profile had a part of its own. A link to it from before still finds it. */
    const read = () => setTab(window.location.hash === "#profile" ? "settings" : (TABS.find(({ id }) => `#${id}` === window.location.hash)?.id ?? null));
    read();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- it asks the server, and the answer comes later
    void load();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [load]);

  if (now === "loading")
    return (
      <div role="status" aria-label="Opening your account" className={PAGE}>
        <h1 className="sr-only">Your account</h1>
        <div className="flex items-center gap-4 sm:gap-5">
          <Skeleton className="size-14 rounded-full sm:size-16" />
          <div>
            <Skeleton className="h-9 w-52" />
            <Skeleton className="mt-2 h-5 w-40" />
          </div>
        </div>
        <Skeleton className="mt-9 h-64 rounded-card" />
      </div>
    );
  if (now === "deleted")
    return (
      <Middle title="Your account is deleted" text="Your name, email and what you saved are gone. The free kit still works, with no account.">
        <Button asChild size="lg">
          <HomeLink>Back to Plain UI</HomeLink>
        </Button>
      </Middle>
    );
  if ("error" in now)
    return (
      <Middle title="We can't open your account" text={now.error}>
        <Button
          size="lg"
          onClick={() => {
            setNow("loading");
            void load();
          }}
        >
          Try again
        </Button>
      </Middle>
    );

  const { person } = now;
  const change = (patch: Partial<Person>) => setNow((was) => (typeof was === "object" && "person" in was ? { person: { ...was.person, ...patch } } : was));
  const first: Tab = person.bought ? "pro" : "saved";
  const on = tab === null || (tab === "pro" && !person.bought) ? first : tab;
  const tabs = TABS.filter(({ id }) => id !== "pro" || person.bought);
  const page = tabs.find(({ id }) => id === on)!;
  return (
    <div className={cn(PAGE, "mx-auto w-full max-w-[1100px] pt-4 sm:pt-6")}>
      <Tabs
        value={on}
        orientation={wide ? "vertical" : "horizontal"}
        onValueChange={(to) => {
          setTab(to as Tab);
          window.history.replaceState(null, "", `#${to}`);
        }}
        className="gap-6 lg:flex-row lg:gap-12"
      >
        <div className="min-w-0 lg:sticky lg:top-22 lg:w-52 lg:shrink-0 lg:self-start">
          <h1 className="text-[min(7vw,28px)] leading-[1.15] font-medium tracking-[-0.03em] wrap-anywhere">{person.name ?? "Your account"}</h1>
          <p className="mt-1.5 text-[14px] wrap-anywhere text-ink-2">{person.email}</p>
          <TabsList ref={row} variant="segmented" className="mt-5 w-full justify-start overflow-x-auto bg-transparent p-0 [scrollbar-width:none]" aria-label="Your account">
            {tabs.map(({ id, label, Drawn }) => (
              <TabsTrigger key={id} value={id} className="h-9 shrink-0 justify-start gap-2.5 px-2.5 text-[14px]">
                <Drawn play="none" className="size-4.5" />
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-5">
            <h2 className="text-[20px] font-medium tracking-[-0.02em]">{page.label}</h2>
            <p className="mt-0.5 text-[14px] text-ink-2">{page.text}</p>
          </div>
          <TabsContent value="news">
            <News latest={latest} />
          </TabsContent>
          <TabsContent value="saved">
            <Saved person={person} onFound={found} />
          </TabsContent>
          {person.bought && (
            <TabsContent value="pro">
              <ProTab view="license" products={products} />
            </TabsContent>
          )}
          <TabsContent value="billing">
            {person.bought ? <ProTab view="billing" products={products} /> : <NoPurchase email={person.email} onFound={found} />}
          </TabsContent>
          <TabsContent value="downloads">
            <DownloadList downloads={downloads} bought={person.bought} />
          </TabsContent>
          <TabsContent value="settings" className="grid gap-4">
            <Profile person={person} saved={savedNow(person.saved, chosen).length} />
            <Settings
              person={person}
              onNews={(news) => change({ news })}
              onDeleted={() => {
                keepFace(null);
                forgetWho();
                setNow("deleted");
              }}
            />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );

  function found() {
    toast.success("Pro is on this account now", { id: "claim" });
    void load();
  }
}

function NoPurchase({ email, onFound }: { email: string; onFound: () => void }) {
  /* Undefined until it is asked for the first time. */
  const [find, setFind] = useState<boolean>();
  return (
    <Box>
      <BoxTitle>No purchase on this account</BoxTitle>
      <p className="mt-1 text-[14px] text-ink-2">
        Already paid? <TextButton onClick={() => setFind(true)}>Find your purchase</TextButton>
      </p>
      <Button asChild className="mt-4">
        <Link href="/pricing">See prices</Link>
      </Button>
      {find !== undefined && <FindWindow open={find} onOpenChange={setFind} email={email} onFound={onFound} />}
    </Box>
  );
}

function Middle({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="grid flex-1 content-center justify-items-center gap-3 px-5 py-28 text-center">
      <h1 className="text-[clamp(28px,3.4vw,38px)] leading-tight font-semibold tracking-[-0.03em]">{title}</h1>
      <p className="max-w-[440px] text-[16px] text-pretty text-ink-2">{text}</p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

type Found = Pick<Entry, "kind" | "title" | "from" | "href" | "pro" | "thumb"> & { pictures?: Pictures; mode?: Mode };

function Saved({ person, onFound }: { person: Person; onFound: () => void }) {
  const [all, setAll] = useState<Found[] | "failed" | null>(null);
  /* Undefined until it is asked for the first time. */
  const [find, setFind] = useState<boolean>();
  const chosen = useChosen();
  const now = useMemo(() => savedNow(person.saved, chosen), [person.saved, chosen]);
  const saved = useHeld(now, "/account");
  const some = saved.length > 0;
  useEffect(() => {
    if (!some) return;
    void call<Found[]>("library").then((answer) => setAll(answer.ok ? answer.data : "failed"));
  }, [some]);

  const items = Array.isArray(all) ? saved.flatMap((name) => all.find((one) => one.href === `/${name}`) ?? []) : [];

  function remove(item: Found) {
    const name = item.href.slice(1);
    keep(name, item.title, false);
    /* It is gone from the list, so this one has a message, to put it back. */
    toast(`${item.title} removed`, { id: `removed ${name}`, action: { label: "Undo", onClick: () => keep(name, item.title, true) } });
  }

  return (
    <>
      <ItemCards items={items.flatMap((item) => itemOf(item) ?? [])} home="/account" busy={some && !all}>
      {!some ? (
        <EmptyState className="py-16">
          <EmptyStateIcon>
            <BookmarkIcon />
          </EmptyStateIcon>
          <EmptyStateTitle>Nothing saved yet</EmptyStateTitle>
          <EmptyStateDescription>Press the bookmark on a screen, and it waits here.</EmptyStateDescription>
          <EmptyStateActions>
            <Button asChild>
              <Link href="/screens">See the screens</Link>
            </Button>
          </EmptyStateActions>
        </EmptyState>
      ) : all === null ? (
        <Spinner className="mx-auto my-20" label="Loading what you saved" />
      ) : all === "failed" ? (
        <p role="alert" className="py-16 text-center text-ink-2">
          We can&apos;t show what you saved now. It is still there. Load the page again in a minute.
        </p>
      ) : (
        <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <li key={item.href} data-item={itemOf(item)?.name} className="relative min-w-0">
              {(item.pictures || item.thumb) && (
                <div data-item-box data-item-thing={item.kind === "block" ? undefined : ""} className="mb-3 overflow-hidden rounded-card border border-line">
                  {/* A flow of a product comes without its large pictures. The one from the search is there for everything. */}
                  {item.pictures ? <ProPicture pictures={item.pictures} thing={item.kind === "block"} mode={item.mode} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" alt="" /> : <div className="aspect-[1.6]">{item.thumb && <Thumb {...item.thumb} />}</div>}
                </div>
              )}
              <div className="flex items-start gap-2">
                <div className="mr-auto min-w-0">
                  <h3 className="text-[15px] font-medium">
                    <Link data-item-link={itemOf(item) && ""} href={item.href} prefetch={WHOLE_PAGES ? false : undefined} className="flex items-center gap-2 outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline">
                      {item.title}
                      {item.pro && <ProBadge small />}
                    </Link>
                  </h3>
                  <p className="text-[14px] text-ink-2">{item.from}</p>
                </div>
                <Button variant="ghost" size="icon-lg" className="relative z-1 text-brand hover:text-brand" aria-label={`Remove ${item.title}`} onClick={() => remove(item)}>
                  <BookmarkIcon variant="solid" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      </ItemCards>
      {!person.pro && (
        <Box className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <div className="mr-auto">
            <h2 className="flex items-center gap-2 text-[16px] font-semibold">
              Start from a whole product <ProBadge />
            </h2>
            <p className="mt-1 text-[14px] text-ink-2">
              Already paid? <TextButton onClick={() => setFind(true)}>Find your purchase</TextButton>
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/pricing">See prices</Link>
          </Button>
        </Box>
      )}
      {find !== undefined && <FindWindow open={find} onOpenChange={setFind} email={person.email} onFound={onFound} />}
    </>
  );
}

function Row({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 border-t border-line py-5 first:border-0 first:pt-0 last:pb-0">
      <div className="mr-auto min-w-0">
        <h3 className="text-[15px] font-medium">{title}</h3>
        <p className="mt-0.5 text-[14px] leading-relaxed text-ink-2">{text}</p>
      </div>
      {children}
    </div>
  );
}

function Settings({ person, onNews, onDeleted }: { person: Person; onNews: (on: boolean) => void; onDeleted: () => void }) {
  const [remove, setRemove] = useState<boolean>();
  const router = useRouter();
  async function news(on: boolean) {
    onNews(on);
    const answer = await call("account/news", "PUT", { on });
    if (answer.ok) return toast.success(on ? "You'll hear from us" : "No more news emails", { id: "news" });
    onNews(!on);
    toast.error(answer.error, { id: "news" });
  }
  async function leave() {
    if (await signOut()) router.push("/");
    else toast.error("We couldn't sign you out. Try again.", { id: "out" });
  }
  return (
    <Box>
      <Row title="Email me what's new" text="New products and screens. You can stop any time.">
        <Switch aria-label="Email me what's new" checked={person.news} onCheckedChange={news} />
      </Row>
      <Row title="Privacy" text="What we keep, and who helps us.">
        <Button asChild variant="secondary">
          <Link href="/privacy">Read</Link>
        </Button>
      </Row>
      <Row title="Sign out" text="On this device.">
        <Button variant="secondary" onClick={leave}>
          Sign out
        </Button>
      </Row>
      <Row title="Delete account" text={person.bought ? "Your key stops too." : "Your saved items go with it."}>
        <Button variant="destructive" onClick={() => setRemove(true)}>
          Delete
        </Button>
      </Row>
      {remove !== undefined && <DeleteWindow open={remove} onOpenChange={setRemove} bought={person.bought} onDeleted={onDeleted} />}
    </Box>
  );
}
