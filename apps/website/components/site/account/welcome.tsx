"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { CheckIcon } from "@/components/icons/check";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { MEASURE_KEY, note } from "@/lib/note";

import { call } from "./api";
import { Box, BoxTitle, LINK, PAGE } from "./box";
import { Connect, KeyRow } from "./key";
import { askAgain, join, TO_ACCOUNT, useWho, whoNow } from "./who";

type Bought = { state: "elsewhere" } | { state: "checking" } | { state: "failed" } | { state: "ready"; key: string; plan?: "once" | "yearly"; email: string };
type State = Bought | { state: "slow" } | { state: "unreachable"; error: string };

const EVERY = 2_000;
const UNTIL_SLOW = 45_000;

function Message({ title, children, actions }: { title: string; children: React.ReactNode; actions: React.ReactNode }) {
  return (
    <div className="grid flex-1 content-center justify-items-center gap-3 px-5 py-28 text-center">
      <h1 className="text-[clamp(28px,3.4vw,38px)] leading-tight font-semibold tracking-[-0.03em] text-balance">{title}</h1>
      <p className="max-w-[440px] text-[16px] leading-relaxed text-pretty text-ink-2">{children}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">{actions}</div>
    </div>
  );
}

/** Leads to the account. A visitor signs in first, in a window over this page, so their key stays here behind it. */
const AccountLink = (props: Omit<React.ComponentProps<typeof Link>, "href">) => (
  <Link
    {...props}
    href="/account"
    onClick={(e) => {
      if (whoNow() !== "visitor" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      /* Safari does not focus a link that is pressed, and closing gives the focus back to it. */
      e.currentTarget.focus();
      join({ ...TO_ACCOUNT, wish: { next: "/account" } });
    }}
  />
);

const ToAccount = ({ variant, member }: { variant?: "secondary"; member: boolean }) => (
  <Button asChild size="lg" variant={variant}>
    <AccountLink>{member ? "Open your account" : "Sign in"}</AccountLink>
  </Button>
);

/** The page after paying. The key comes a moment after the payment, so it asks until it is there. */
export function Welcome({ product }: { product: { name: string; title: string } }) {
  const [now, setNow] = useState<State>({ state: "checking" });
  const [round, setRound] = useState(0);
  const member = useWho() !== "visitor";

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const id = query.get("checkout");
    const counted = query.has("counted");
    /* The payment service adds a token that opens the buyer's page there. It must not stay in the history. */
    if (id) window.history.replaceState(window.history.state, "", `${window.location.pathname}?checkout=${encodeURIComponent(id)}${counted ? "&counted" : ""}`);
    const started = Date.now();
    let timer: ReturnType<typeof setTimeout>;
    let over = false;
    async function look() {
      const answer = id ? await call<Bought>(`bought?checkout=${encodeURIComponent(id)}`) : undefined;
      if (over) return;
      const waited = Date.now() - started > UNTIL_SLOW;
      if (!answer) return setNow({ state: "elsewhere" });
      if (answer.ok && answer.data.state !== "checking") {
        /* The rest of the site stops offering Pro. */
        if (answer.data.state === "ready" && whoNow() !== "visitor") void askAgain();
        /* Coming back to this page is not another purchase, so its address says that this one was counted. */
        if (MEASURE_KEY && answer.data.state === "ready" && !counted) {
          note("pro bought", { plan: answer.data.plan ?? "unknown" });
          window.history.replaceState(window.history.state, "", `${window.location.pathname}?checkout=${encodeURIComponent(id!)}&counted`);
        }
        return setNow(answer.data);
      }
      /* One missed answer is not a failure while the payment is on its way. */
      if (waited) return setNow(answer.ok ? { state: "slow" } : { state: "unreachable", error: answer.error });
      timer = setTimeout(look, EVERY);
    }
    void look();
    return () => {
      over = true;
      clearTimeout(timer);
    };
  }, [round]);

  const again = () => {
    setNow({ state: "checking" });
    setRound(round + 1);
  };

  if (now.state === "checking")
    return (
      <div role="status" className="grid flex-1 content-center justify-items-center gap-4 px-5 py-28 text-center">
        <Spinner className="size-6" aria-hidden />
        <h1 className="text-[22px] font-semibold tracking-[-0.02em]">Checking your payment</h1>
        <p className="text-[15px] text-ink-2">This takes a few seconds. Keep this page open.</p>
      </div>
    );
  if (now.state === "failed")
    return (
      <Message title="The payment didn't go through" actions={<Button asChild size="lg"><Link href="/pricing">Back to the prices</Link></Button>}>
        You don&apos;t have Pro yet. Try another card, or ask your bank why it said no.
      </Message>
    );
  if (now.state === "elsewhere")
    return (
      <Message title="Your key is in your account" actions={<ToAccount member={member} />}>
        This page shows a key only in the browser that paid. {member ? "It is also in the account with the email you paid with." : "Sign in with the email you paid with to see it."}
      </Message>
    );
  if (now.state === "slow" || now.state === "unreachable")
    return (
      <Message
        title={now.state === "slow" ? "This takes longer than usual" : "We can't check it now"}
        actions={
          <>
            <Button size="lg" onClick={again}>
              Check again
            </Button>
            <ToAccount variant="secondary" member={member} />
          </>
        }
      >
        Don&apos;t pay again. If the payment worked, your key will be in {member ? "the account with the email you paid with." : "your account. Sign in with the email you paid with."}
      </Message>
    );

  return (
    <div className={PAGE}>
      <div className="mx-auto grid max-w-[720px] gap-4">
        <header className="mb-4 grid justify-items-center gap-2 text-center">
          <span className="mb-2 grid size-11 place-items-center rounded-full bg-ink text-page">
            <CheckIcon className="size-5" />
          </span>
          <h1 className="text-[clamp(32px,4.4vw,46px)] leading-tight font-semibold tracking-[-0.035em]">You&apos;re in</h1>
          <p className="text-[16px] text-ink-2">
            Pro, {now.plan === "yearly" ? "for a year" : "for good"}. The receipt goes to <span className="wrap-anywhere text-ink">{now.email}</span>.
          </p>
        </header>
        <Box>
          <BoxTitle className="mb-4">Your license key</BoxTitle>
          <KeyRow value={now.key} open />
          <p className="mt-3 text-[13.5px] leading-relaxed text-ink-2">
            Treat it like a password. It is also in{" "}
            <AccountLink className={LINK}>
              your account
            </AccountLink>
            , with the email you paid with.
          </p>
        </Box>
        <Box>
          <BoxTitle className="mb-5">Set up a project</BoxTitle>
          <Connect value={now.key} product={product} />
        </Box>
      </div>
    </div>
  );
}
