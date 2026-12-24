import type { Metadata } from "next";
import Link from "next/link";

import { BlockFrame } from "@/components/docs/block-frame";
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { Cta } from "@/components/site/cta";
import { Heading, PageHeader } from "@/components/site/frame";
import { Section } from "@/components/site/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { findBlock } from "@/lib/blocks";
import { CONTACT_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Showcase",
  description: "Apps built with Plain. The first is Owed, an invoice tracker you can use in the page.",
};

/* Real apps only. Owed is its own project; public/apps/owed is its build. */
const OWED = "/apps/owed";

const AS_INSTALLED = ["analytics", "detail-panel", "settings-group", "danger-zone", "chat-thread", "agent-steps", "approval-card"];
const CHANGED = ["app-shell", "issue-table", "activity-feed", "notification-panel"];

const TRY = [
  ["Write an invoice", "Save it as a draft or mark it as sent, then open it as a page you can print."],
  ["Chase a late one", "Open an invoice that is late and send a reminder. It writes the message for you to edit."],
  ["Ask the assistant", "It drafts a reminder and asks before it sends it. It follows a script, there is no AI model behind it."],
];

function Blocks({ title, names }: { title: string; names: string[] }) {
  return (
    <div>
      <h3 className="text-[14.5px] font-medium">{title}</h3>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {names.map((name) => (
          <li key={name}>
            <Badge asChild>
              <Link href={`/blocks/${name}`}>{findBlock(name)?.title}</Link>
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHeader label="Showcase" title="Apps built with Plain." text="Real apps you can open and use. There is one so far, and we made it." />

      <Section first className="pt-6 sm:pt-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-[24px] font-semibold tracking-[-0.025em]">Owed</h2>
              <Badge variant="outline">Made by us</Badge>
            </div>
            <p className="mt-2 max-w-[56ch] text-[15.5px] leading-relaxed text-ink-2">
              Invoices for freelancers: who owes you, how much, and how late they are.
            </p>
          </div>
          {/* A plain link: the app is a separate build, not a page of this site. */}
          <Button asChild>
            <a href={OWED} target="_blank" rel="noreferrer">
              Open the app
              <ArrowUpRightIcon />
            </a>
          </Button>
        </div>

        <div className="mt-7 overflow-hidden rounded-card border border-line shadow-card">
          <BlockFrame name="owed" src={`${OWED}/overview?demo`} title="Owed, running" height={800} />
        </div>
        <p className="mt-3 text-[13px] text-ink-2">This is the app, not a picture. The clients are made up, and what you change stays in your browser.</p>

        <div className="mt-12 grid gap-x-14 gap-y-10 lg:grid-cols-2">
          <dl className="grid content-start gap-5">
            {TRY.map(([title, text]) => (
              <div key={title}>
                <dt className="text-[14.5px] font-medium">{title}</dt>
                <dd className="mt-1 max-w-[52ch] text-[14.5px] leading-relaxed text-ink-2">{text}</dd>
              </div>
            ))}
          </dl>
          <div className="grid content-start gap-7">
            <Blocks title="Blocks used as installed" names={AS_INSTALLED} />
            <Blocks title="Blocks changed to fit" names={CHANGED} />
            <p className="max-w-[56ch] text-[14.5px] leading-relaxed text-ink-2">
              It is its own Next.js project, set up with the same install commands as the docs. None of the components it installed were edited.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <Heading title="Built something with Plain?" detail="Send a link and a line about what it does. It has to be live, so people can open it." />
        <Button asChild variant="outline" className="mt-7">
          <a href={CONTACT_URL}>
            Get in touch
            <ArrowUpRightIcon />
          </a>
        </Button>
      </Section>

      <Cta />
    </>
  );
}
