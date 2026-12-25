"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { BookmarkIcon } from "@/components/icons/bookmark";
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
import type { Entry } from "@/lib/library";
import type { Mode } from "@/lib/look";
import type { Pictures } from "@/lib/pro";

import { call, type Account as Person } from "./api";
import { Box, PAGE, TextButton } from "./box";
import type { Product } from "./pro";
import { faceOf, FacePicture, keepFace } from "./face";
import { forgetWho, signOut } from "./who";

/* Most visits need none of these. */
const ProTab = dynamic(() => import("./pro").then((m) => m.ProTab));
const FindWindow = dynamic(() => import("./windows").then((m) => m.FindWindow));
const DeleteWindow = dynamic(() => import("./windows").then((m) => m.DeleteWindow));

type Tab = "pro" | "saved" | "settings";
type State = { person: Person } | { error: string } | "loading" | "deleted";

const toSignIn = () => window.location.replace("/signin?next=/account");

/** The link from the email that moves a purchase here: /account#claim=... */
async function claimFromAddress() {
  const token = new URLSearchParams(window.location.hash.slice(1)).get("claim");
  if (!token) return undefined;
  /* It works once, so it leaves the address before it is used. */
  window.history.replaceState(null, "", "/account");
  const answer = await call("account/claim", "POST", { token });
  return { ...answer, link: `/account#claim=${token}` };
}

export function Account({ products }: { products: Product[] }) {
  const [now, setNow] = useState<State>("loading");
  const [tab, setTab] = useState<Tab | null>(null);

  const load = useCallback(async () => {
    const claimed = await claimFromAddress();
    /* Someone who isn't signed in here comes back with the link still in the address. */
    if (claimed?.status === 401) return window.location.replace(`/signin?next=${encodeURIComponent(claimed.link)}`);
    const answer = await call<Person>("account");
    if (answer.status === 401) return toSignIn();
    if (!answer.ok) return setNow({ error: answer.error });
    setNow({ person: answer.data });
    keepFace(answer.data);
    /* The header can have been drawn before the server said who this is. */
    forgetWho();
    if (claimed?.ok) toast.success("Pro is on this account now", { id: "claim" });
    else if (claimed && !claimed.ok) toast.error(claimed.error, { id: "claim" });
  }, []);

  useEffect(() => {
    const read = () => setTab((/^#(pro|saved|settings)$/.exec(window.location.hash)?.[1] as Tab) ?? null);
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
          <Link href="/">Back to Plain</Link>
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
  return (
    <div className={PAGE}>
      <div className="flex items-center gap-4 sm:gap-5">
        <FacePicture face={faceOf(person)} className="size-14 text-[20px] sm:size-16" />
        <div className="min-w-0">
          <h1 className="text-[clamp(26px,3.4vw,38px)] leading-tight font-semibold tracking-[-0.03em] wrap-anywhere">{person.name ?? "Your account"}</h1>
          <p className="mt-1 text-[15px] wrap-anywhere text-ink-2">{person.email}</p>
        </div>
      </div>
      <Tabs
        value={on}
        onValueChange={(to) => {
          setTab(to as Tab);
          window.history.replaceState(null, "", `#${to}`);
        }}
        className="mt-7 gap-8"
      >
        <TabsList variant="line" className="w-full" aria-label="Your account">
          {person.bought && <TabsTrigger value="pro">Pro</TabsTrigger>}
          <TabsTrigger value="saved">Saved</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        {person.bought && (
          <TabsContent value="pro">
            <ProTab products={products} />
          </TabsContent>
        )}
        <TabsContent value="saved">
          <Saved
            person={person}
            onChange={(saved) => change({ saved })}
            onFound={() => {
              toast.success("Pro is on this account now", { id: "claim" });
              void load();
            }}
          />
        </TabsContent>
        <TabsContent value="settings">
          <Settings person={person} onNews={(news) => change({ news })} onDeleted={() => {
              keepFace(null);
              forgetWho();
              setNow("deleted");
            }} />
        </TabsContent>
      </Tabs>
    </div>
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

type Found = Pick<Entry, "title" | "from" | "href" | "pro" | "thumb"> & { pictures?: Pictures; mode?: Mode };

function Saved({ person, onChange, onFound }: { person: Person; onChange: (saved: string[]) => void; onFound: () => void }) {
  const [all, setAll] = useState<Found[] | "failed" | null>(null);
  /* Undefined until it is asked for the first time. */
  const [find, setFind] = useState<boolean>();
  const some = person.saved.length > 0;
  useEffect(() => {
    if (!some) return;
    void call<Found[]>("library").then((answer) => setAll(answer.ok ? answer.data : "failed"));
  }, [some]);

  const items = Array.isArray(all) ? person.saved.flatMap((name) => all.find((one) => one.href === `/${name}`) ?? []) : [];

  async function put(item: Found, saved: string[], method: "PUT" | "DELETE") {
    const was = person.saved;
    onChange(saved);
    const answer = await call(`account/saved${item.href}`, method);
    if (!answer.ok) {
      onChange(was);
      toast.error(answer.error, { id: "saved" });
    }
    return answer.ok;
  }
  async function remove(item: Found) {
    const was = person.saved;
    if (await put(item, was.filter((one) => `/${one}` !== item.href), "DELETE")) toast(`${item.title} removed`, { id: "saved", action: { label: "Undo", onClick: () => void put(item, was, "PUT") } });
  }

  return (
    <>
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
        <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.href} className="group relative min-w-0">
              {(item.pictures || item.thumb) && (
                <div className="mb-3 overflow-hidden rounded-card border border-line transition-colors group-hover:border-ink-3">
                  {/* A flow of a product comes without its large pictures. The one from the search is there for everything. */}
                  {item.pictures ? <ProPicture pictures={item.pictures} mode={item.mode} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" alt="" /> : <div className="aspect-[1.6]">{item.thumb && <Thumb {...item.thumb} />}</div>}
                </div>
              )}
              <div className="flex items-start gap-2">
                <div className="mr-auto min-w-0">
                  <h2 className="text-[15px] font-medium">
                    <Link href={item.href} className="flex items-center gap-2 outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline">
                      {item.title}
                      {item.pro && <ProBadge />}
                    </Link>
                  </h2>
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
        <h2 className="text-[15px] font-medium">{title}</h2>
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
    <Box className="max-w-[720px]">
      <Row title="Email me what's new" text="New products and screens. You can stop any time.">
        <Switch aria-label="Email me what's new" checked={person.news} onCheckedChange={news} />
      </Row>
      <Row title="Privacy" text="What we keep, and who helps us.">
        <Button asChild variant="secondary">
          <Link href="/privacy">Read</Link>
        </Button>
      </Row>
      <Row title="Sign out" text="On this computer.">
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
