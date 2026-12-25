"use client";

import { useId, useRef, useState } from "react";

import { useCloseOnLeave } from "@/components/site/leave";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";

import { call } from "./api";
import { AskForm } from "./email-form";
import { Connect } from "./key";

/** Closing gives the focus back to what opened the window. There is no trigger inside it that could. */
function WindowContent(props: React.ComponentProps<typeof DialogContent>) {
  const from = useRef<Element | null>(null);
  return (
    <DialogContent
      onOpenAutoFocus={() => {
        from.current = document.activeElement;
      }}
      onCloseAutoFocus={(e) => {
        e.preventDefault();
        if (from.current instanceof HTMLElement) from.current.focus();
      }}
      {...props}
    />
  );
}

type Window = { open: boolean; onOpenChange: (open: boolean) => void };
type Body<T> = Omit<T, "open" | "onOpenChange"> & { onClose: () => void };
type Busy = { busy: boolean; setBusy: (busy: boolean) => void };

/* What a window asks is a part of its own inside it, so a window that opens again starts fresh. */

export function ConnectWindow({ value, product, open, onOpenChange }: Window & { value: string; product: { name: string; title: string } }) {
  useCloseOnLeave(open, onOpenChange);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <WindowContent className="sm:max-w-[640px]">
        <DialogHeader>
          <DialogTitle>Set up a project</DialogTitle>
          <DialogDescription>Once per project. After that, one command brings what you want.</DialogDescription>
        </DialogHeader>
        <Connect value={value} product={product} />
      </WindowContent>
    </Dialog>
  );
}

type Replacing = Window & { onReplaced: (key: string) => void };
export function ReplaceWindow({ open, onOpenChange, ...props }: Replacing) {
  const [busy, setBusy] = useState(false);
  /* While it asks it stays, so an answer that says no is still seen after coming back. */
  useCloseOnLeave(open && !busy, onOpenChange);
  return (
    <Dialog open={open} onOpenChange={(to) => !busy && onOpenChange(to)}>
      <WindowContent>
        <Replace busy={busy} setBusy={setBusy} onClose={() => onOpenChange(false)} {...props} />
      </WindowContent>
    </Dialog>
  );
}
/* It stays open until the answer is there, so nobody misses that the old key still works. */
function Replace({ onReplaced, onClose, busy, setBusy }: Body<Replacing> & Busy) {
  const [error, setError] = useState("");
  async function replace() {
    if (busy) return;
    setBusy(true);
    setError("");
    const answer = await call<{ key: string }>("account/key", "POST");
    setBusy(false);
    if (!answer.ok) return setError(answer.error);
    onReplaced(answer.data.key);
    onClose();
    toast.success("Your new key is ready");
  }
  return (
    <>
      <DialogHeader>
        <DialogTitle>Replace your key?</DialogTitle>
        <DialogDescription>Do this if someone else saw it. The old key stops within a minute, so put the new one in every project that installs Pro.</DialogDescription>
      </DialogHeader>
      <FieldError>{error}</FieldError>
      <DialogFooter showCloseButton>
        <Button aria-disabled={busy || undefined} onClick={replace}>
          {busy && <Spinner />}
          Replace key
        </Button>
      </DialogFooter>
    </>
  );
}

type Finding = Window & { email: string; onFound: () => void };
/** Someone paid with another email, or has a key that is on no account. */
export function FindWindow({ open, onOpenChange, ...props }: Finding) {
  useCloseOnLeave(open, onOpenChange);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <WindowContent>
        <Find onClose={() => onOpenChange(false)} {...props} />
      </WindowContent>
    </Dialog>
  );
}
function Find({ email, onFound, onClose }: Body<Finding>) {
  const [sent, setSent] = useState(false);
  return sent ? (
    <>
      <DialogHeader>
        <DialogTitle>Check that inbox</DialogTitle>
        <DialogDescription>If Pro was bought with that email, a link is on its way. Open it in this browser, and Pro moves to this account.</DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <Button variant="outline" onClick={() => setSent(false)}>
          Try another email
        </Button>
        <Button onClick={onClose}>Done</Button>
      </DialogFooter>
    </>
  ) : (
    <>
      <DialogHeader>
        <DialogTitle>Find your purchase</DialogTitle>
        <DialogDescription>
          Pro isn&apos;t on <span className="wrap-anywhere text-ink">{email}</span>. Did you pay with another email?
        </DialogDescription>
      </DialogHeader>
      <Tabs defaultValue="email" className="gap-4">
        <TabsList variant="segmented" className="w-full *:flex-1">
          <TabsTrigger value="email">I know the email</TabsTrigger>
          <TabsTrigger value="key">I have the key</TabsTrigger>
        </TabsList>
        <TabsContent value="email">
          <AskForm
            label="Email you paid with"
            button="Send me a link"
            onSend={async (paid) => {
              const answer = await call("account/find", "POST", { email: paid });
              if (!answer.ok) return answer.error;
              setSent(true);
            }}
          />
        </TabsContent>
        <TabsContent value="key">
          <AskForm
            kind="key"
            label="License key"
            button="Add Pro to this account"
            onSend={async (key) => {
              const answer = await call("account/claim", "POST", { key });
              if (!answer.ok) return answer.error;
              onClose();
              onFound();
            }}
          />
        </TabsContent>
      </Tabs>
    </>
  );
}

type Deleting = Window & { bought: boolean; onDeleted: () => void };
export function DeleteWindow({ open, onOpenChange, ...props }: Deleting) {
  const [busy, setBusy] = useState(false);
  /* While it asks it stays, so an answer that says no is still seen after coming back. */
  useCloseOnLeave(open && !busy, onOpenChange);
  return (
    <Dialog open={open} onOpenChange={(to) => !busy && onOpenChange(to)}>
      <WindowContent>
        <Delete busy={busy} setBusy={setBusy} {...props} />
      </WindowContent>
    </Dialog>
  );
}
function Delete({ bought, onDeleted, busy, setBusy }: Omit<Deleting, keyof Window> & Busy) {
  const [word, setWord] = useState("");
  const [error, setError] = useState("");
  const box = useRef<HTMLInputElement>(null);
  const id = useId();
  const wrong = (text: string) => {
    setError(text);
    box.current?.focus();
  };
  async function remove(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (word.trim().toLowerCase() !== "delete") return wrong('Type the word "delete".');
    setBusy(true);
    const answer = await call("account", "DELETE");
    setBusy(false);
    if (!answer.ok) return wrong(answer.error);
    onDeleted();
  }
  const lines = bought
    ? ["Your key stops, so Pro can't be installed or updated.", "A yearly plan ends now, and Pro paid once doesn't come back if you join again.", "Your name, email and saved items go.", "The code in your projects stays yours."]
    : ["Your name, email and saved items go.", "The free kit keeps working, with no account."];
  return (
    <form noValidate className="contents" onSubmit={remove}>
      <DialogHeader>
        <DialogTitle>Delete your account?</DialogTitle>
        <DialogDescription>You can&apos;t undo this.</DialogDescription>
      </DialogHeader>
      <ul className="grid list-disc gap-1.5 pl-5 text-[14.5px] leading-relaxed marker:text-ink-3">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <Field invalid={!!error}>
        <FieldLabel htmlFor={id}>Type delete to confirm</FieldLabel>
        <Input ref={box} id={id} autoComplete="off" autoCapitalize="none" className="h-10 max-sm:text-[16px]" value={word} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} onChange={(e) => (setWord(e.target.value), setError(""))} />
        <FieldError id={`${id}-error`}>{error}</FieldError>
      </Field>
      <DialogFooter showCloseButton>
        <Button type="submit" aria-disabled={busy || undefined} className="bg-danger-fill text-white hover:bg-[color-mix(in_srgb,var(--danger-fill),black_12%)]">
          {busy && <Spinner />}
          Delete account
        </Button>
      </DialogFooter>
    </form>
  );
}
