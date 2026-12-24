"use client";

import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

/** One box with its button. What is wrong shows under the box, and the box gets the focus. */
export function AskForm({ kind = "email", label, button, disabled, onSend, children }: { kind?: "email" | "key"; label: string; button: string; disabled?: boolean; /** Answers what went wrong, or nothing. */ onSend: (value: string) => Promise<string | void>; children?: React.ReactNode }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const box = useRef<HTMLInputElement>(null);
  const id = useId();

  const wrong = (text: string) => {
    setError(text);
    box.current?.focus();
  };

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (busy || disabled) return;
    const text = value.trim();
    if (kind === "email" && !/^\S+@\S+\.\S+$/.test(text)) return wrong("Write a full email, like name@example.com.");
    if (kind === "key" && text.length < 8) return wrong("Paste the whole key.");
    setBusy(true);
    const failed = await onSend(text);
    setBusy(false);
    if (failed) wrong(failed);
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={send}>
      <Field invalid={!!error}>
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        <Input
          ref={box}
          id={id}
          {...(kind === "email" ? { type: "email", autoComplete: "email", inputMode: "email", placeholder: "name@example.com" } : { autoComplete: "off", spellCheck: false, placeholder: "PLAIN-..." })}
          className={kind === "key" ? "h-10 font-mono max-sm:text-[16px]" : "h-10 max-sm:text-[16px]"}
          value={value}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => {
            setValue(e.target.value);
            setError("");
          }}
        />
        <FieldError id={`${id}-error`}>{error}</FieldError>
      </Field>
      {children}
      <Button type="submit" size="lg" className="w-full" disabled={disabled} aria-disabled={busy || undefined}>
        {busy && <Spinner />}
        {button}
      </Button>
    </form>
  );
}
