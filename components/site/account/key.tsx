"use client";

import { useState } from "react";
import Link from "next/link";

import { EyeIcon } from "@/components/icons/eye";
import { EyeOffIcon } from "@/components/icons/eye-off";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { CopyButton } from "@/components/ui/copy-button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KEY_NAME, PRO_REGISTRY_URL, installOf } from "@/lib/accounts";
import { REGISTRY_URL } from "@/lib/site";

import { LINK } from "./box";

/** The license key, hidden until someone asks. Copying works while it is hidden. */
export function KeyRow({ value, open = false }: { value: string; open?: boolean }) {
  const [show, setShow] = useState(open);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex h-11 min-w-0 flex-[1_1_300px] items-center rounded-lg border border-line-field bg-field pr-1.5 pl-3.5">
        <code className="min-w-0 flex-1 truncate font-mono text-[13px] max-[400px]:text-[12px]">
          <span className="sr-only">{show ? "License key " : "License key, hidden"}</span>
          {show ? value : <span aria-hidden>{`${"•".repeat(16)}${value.slice(-4)}`}</span>}
        </code>
        <Button variant="ghost" size="icon-md" aria-label={show ? "Hide key" : "Show key"} onClick={() => setShow(!show)}>
          {show ? <EyeOffIcon /> : <EyeIcon />}
        </Button>
      </div>
      <CopyButton value={value} variant="default" size="lg" className="h-11 text-page max-sm:w-full">
        Copy key
      </CopyButton>
    </div>
  );
}

const CONFIG = `"registries": {
  "@plain": "${REGISTRY_URL}",
  "@plain-pro": {
    "url": "${PRO_REGISTRY_URL}",
    "headers": {
      "Authorization": "Bearer \${${KEY_NAME}}"
    }
  }
}`;

const prompt = (product: string) => `Set up Plain Pro in this project.

1. My license key is in .env.local as ${KEY_NAME}. Check that Git ignores that file. Never print the key or write it anywhere else.
2. In components.json, add this and keep what is already there:

${CONFIG}

3. Run this, and show me the files it would change first:

${installOf(product)} --dry-run

If the command is refused, read me the message it gives.`;

function Step({ n, title, text, children }: { n: number; title: string; text: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="grid min-w-0 gap-3">
      <div>
        <h3 className="text-[15px] font-medium">
          {n}. {title}
        </h3>
        <p className="mt-0.5 text-[14px] leading-relaxed text-ink-2">{text}</p>
      </div>
      {children}
    </li>
  );
}

/** From a key to the first installed part: three things to copy by hand, or two for an agent. */
export function Connect({ value, product }: { value: string; product: { name: string; title: string } }) {
  const save = (
    <Step n={1} title="Save your key" text="Put it in this file, and keep the file out of Git.">
      <CodeBlock name=".env.local" code={`${KEY_NAME}=${value}`} />
    </Step>
  );
  return (
    <Tabs defaultValue="hand" className="min-w-0 gap-6">
      <TabsList variant="segmented" className="w-full *:flex-1 sm:w-fit sm:*:flex-none">
        <TabsTrigger value="hand">Do it yourself</TabsTrigger>
        <TabsTrigger value="agent">Ask your agent</TabsTrigger>
      </TabsList>
      <TabsContent value="hand">
        <ol className="grid min-w-0 gap-7">
          {save}
          <Step
            n={2}
            title="Connect the project"
            text={
              <>
                Add this to the file you already have. No such file?{" "}
                <Link href="/docs/installation" className={LINK}>
                  Set up Plain first
                </Link>
              </>
            }
          >
            <CodeBlock name="components.json" code={CONFIG} />
          </Step>
          <Step n={3} title="Install" text={`Run this for the whole ${product.title}.`}>
            <CodeBlock name="Terminal" code={installOf(product.name)} />
          </Step>
        </ol>
      </TabsContent>
      <TabsContent value="agent">
        <ol className="grid min-w-0 gap-7">
          {save}
          <Step n={2} title="Give your agent this" text="It never needs to see the key.">
            <CodeBlock name="Prompt" code={prompt(product.name)} className="[&_pre]:max-h-64 [&_pre]:whitespace-pre-wrap" />
          </Step>
        </ol>
      </TabsContent>
    </Tabs>
  );
}
