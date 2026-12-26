"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { OrDivider, ProviderButtons } from "@/components/blocks/provider-buttons";
import { PlainMark } from "@/components/blocks/plain-mark";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldError } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

import { arrive, call, keepWish, ownPage, readWish, type Wish } from "./api";
import { LINK, TextButton } from "./box";
import { AskForm } from "./email-form";
import { keepFace } from "./face";
import { VerifyCode } from "./verify-code";

const enter = async (email: string, otp: string) => {
  const answer = await call("auth/sign-in/email-otp", "POST", { email, otp });
  /* The picture of someone who was here before. */
  if (answer.ok) keepFace(null);
  return answer;
};
const sendCode = async (email: string) => {
  const answer = await call("code", "POST", { email });
  if (!answer.ok) return answer.error;
};
/** Ours are written for people. Better Auth's are not. */
const codeError = (status: number, error: string) => (status === 429 || status === 0 || status >= 500 ? error : status === 403 ? "Too many wrong codes. Send a new one." : "That code isn't right. Look at the newest email.");

const Top = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="grid justify-items-center gap-2 text-center">
    <PlainMark small={false} className="mb-3 size-10" />
    <h1 className="text-[24px] leading-snug font-semibold tracking-[-0.02em]">{title}</h1>
    <p className="text-[15px] text-balance text-ink-2">{children}</p>
  </div>
);

type Failed = "cancelled" | "failed";

/** Joining and signing in are the same thing: Google, or a code in an email. */
export function SignIn({ title = "Join Plain", text = "Save what you like and hear what's new. The free kit never needs an account.", wish = {}, failed }: { title?: string; text?: string; wish?: Wish; /** Google sent someone back without signing in, or they cancelled there. */ failed?: Failed }) {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [news, setNews] = useState(false);
  const [away, setAway] = useState(false);

  async function google() {
    keepWish({ ...wish, news });
    const answer = await call<{ url?: string }>("auth/sign-in/social", "POST", { provider: "google", callbackURL: "/signin?done", errorCallbackURL: "/signin?google=failed" });
    if (!answer.ok || !answer.data.url) return "We can't reach Google now. Try again, or use your email.";
    /* Someone else can come back from there. */
    keepFace(null);
    window.location.assign(answer.data.url);
  }

  if (sentTo)
    return (
      <div className="grid gap-5">
        <VerifyCode
          bare
          autoFocus
          email={sentTo}
          onVerify={async (code) => {
            const answer = await enter(sentTo, code);
            if (!answer.ok) return codeError(answer.status, answer.error);
            void arrive();
          }}
          onResend={() => sendCode(sentTo)}
          onChangeEmail={() => setSentTo(null)}
        />
        <p className="text-center text-[13px] text-balance text-ink-2">Or use the button in the same email. Both work once, for 15 minutes.</p>
      </div>
    );

  return (
    <div className="grid gap-7">
      <Top title={title}>{text}</Top>
      <div className="grid gap-4">
        <div className="grid gap-2">
          <ProviderButtons providers={["google"]} buttonClassName="h-10" onProvider={google} onPendingChange={setAway} />
          {failed && !away && <FieldError className="text-center">{failed === "cancelled" ? "You cancelled at Google. Try again, or use your email." : "Google didn't sign you in. Try again, or use your email."}</FieldError>}
        </div>
        <OrDivider />
        <AskForm
          label="Email"
          button="Continue with email"
          disabled={away}
          onSend={async (email) => {
            const wrong = await sendCode(email);
            if (wrong) return wrong;
            keepWish({ ...wish, news });
            setSentTo(email);
          }}
        >
          <label className="flex items-center gap-2.5 py-0.5 text-[14px]">
            <Checkbox checked={news} onCheckedChange={(on) => setNews(on === true)} />
            Email me what&apos;s new
          </label>
        </AskForm>
      </div>
      <p className="text-center text-[13px] leading-relaxed text-ink-2">
        Already a member? This signs you in.
        <br />
        <Link href="/privacy" className={cn(LINK, "text-ink-2")}>
          What we keep about you
        </Link>
      </p>
    </div>
  );
}

/** Opened from the email. It waits for a press, because some inboxes open every link to check it. */
function FromEmail({ email, code, onOther }: { email: string; code: string; onOther: () => void }) {
  const [state, setState] = useState<"ready" | "busy" | "expired" | "sent">("ready");
  const [error, setError] = useState("");

  async function press() {
    /* The code goes out of the address, so it stays out of the history. */
    window.history.replaceState(null, "", "/signin");
    setState("busy");
    setError("");
    const answer = await enter(email, code);
    if (answer.ok) return arrive();
    if (answer.status === 0 || answer.status === 429 || answer.status >= 500) {
      setError(answer.error);
      return setState("ready");
    }
    setState("expired");
  }
  async function again() {
    setState("busy");
    const wrong = await sendCode(email);
    setError(wrong ?? "");
    setState(wrong ? "expired" : "sent");
  }

  const who = <span className="wrap-anywhere text-ink">{email}</span>;
  if (state === "sent") return <div role="status"><Top title="Look in your inbox">A new email is on its way to {who}. Use the button in it.</Top></div>;
  const old = state === "expired";
  return (
    <div className="grid gap-7">
      <Top title={old ? "This link has expired" : "Sign in to Plain"}>{old ? "A link works once, for 15 minutes." : who}</Top>
      <div className="grid gap-3">
        <Button size="lg" className="w-full" aria-disabled={state === "busy" || undefined} onClick={() => state !== "busy" && (old ? again() : press())}>
          {state === "busy" && <Spinner />}
          {old ? "Send a new link" : "Sign in"}
        </Button>
        <FieldError className="text-center">{error}</FieldError>
      </div>
      <TextButton className="mx-auto text-[13.5px]" onClick={onOther}>
        Use another email
      </TextButton>
    </div>
  );
}

type Arrival = { kind: "form"; failed?: Failed; wish: Wish } | { kind: "email"; email: string; code: string } | { kind: "done" };

function readAddress(): Arrival {
  const { search, hash } = window.location;
  const query = new URLSearchParams(search);
  const link = new URLSearchParams(hash.slice(1));
  const [email, code] = [link.get("email"), link.get("code")];
  if (email && code) return { kind: "email", email, code };
  if (query.has("done")) return { kind: "done" };
  /* After Google said no, what someone came for still counts. */
  const failed = query.has("google") ? (query.get("error") === "access_denied" ? "cancelled" : "failed") : undefined;
  return { kind: "form", failed, wish: failed ? readWish() : { next: ownPage(query.get("next")) } };
}

/** The page /signin: what to show depends on who sent someone here. */
export function SignInArrival() {
  const [from, setFrom] = useState<Arrival | null>(null);
  useEffect(() => {
    const read = () => {
      const arrival = readAddress();
      setFrom(arrival);
      if (arrival.kind === "done") void arrive();
    };
    read();
    /* A second email, opened in the tab that is here already. */
    const onHash = () => window.location.hash.includes("code=") && read();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <div className="mx-auto grid min-h-[600px] w-full max-w-[420px] content-center px-5 py-16">
      {from === null || from.kind === "done" ? (
        <Spinner className="mx-auto" label="Signing in" />
      ) : from.kind === "email" ? (
        <FromEmail key={from.code} email={from.email} code={from.code} onOther={() => setFrom({ kind: "form", wish: readWish() })} />
      ) : (
        <SignIn failed={from.failed} wish={from.wish} {...(from.wish.next?.startsWith("/account") && { title: "Sign in to Plain", text: "Your saved items and your license key are in your account." })} />
      )}
    </div>
  );
}
