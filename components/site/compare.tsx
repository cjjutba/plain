
import { CheckIcon } from "@/components/icons/check";
import { XIcon } from "@/components/icons/x";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { Heading, Section } from "./frame";

/*
 * The left panel copies the habits of generated UI on purpose: gradients,
 * glow, emoji and gradient text. Its colours are fixed so it looks the same in
 * both modes, and it is the only place in the kit that uses raw values.
 */
function Generated() {
  return (
    <div className="grid h-full place-items-center rounded-[14px] bg-[#0b0618] p-6 sm:p-8">
      <div
        className="w-full max-w-[300px] rounded-3xl border border-white/15 bg-white/[0.06] p-6 text-center text-white backdrop-blur"
        style={{ boxShadow: "0 0 60px -10px rgb(168 85 247 / 0.55)" }}
      >
        <span className="inline-flex rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-3 py-1 text-[11px] font-semibold">🔥 Most popular</span>
        <p className="mt-4 bg-gradient-to-r from-fuchsia-300 via-violet-300 to-sky-300 bg-clip-text text-[22px] font-bold text-transparent">
          ✨ Supercharge your team
        </p>
        <p className="mt-2 text-[13px] text-white/65">Unlock the full power of AI-driven collaboration 🚀</p>
        <button
          type="button"
          tabIndex={-1}
          className="mt-5 w-full rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-sky-500 py-2.5 text-[13.5px] font-semibold"
          style={{ boxShadow: "0 8px 30px -6px rgb(168 85 247 / 0.7)" }}
        >
          Get Started Now →
        </button>
      </div>
    </div>
  );
}

function PlainVersion() {
  return (
    <div className="grid h-full place-items-center rounded-[14px] bg-canvas p-6 sm:p-8">
      <div className="w-full max-w-[300px] rounded-card border border-line bg-surface p-5 shadow-card">
        <div className="flex items-center justify-between">
          <p className="font-semibold">Team plan</p>
          <Badge variant="ok">Current: Free</Badge>
        </div>
        <p className="mt-1.5 text-[13px] text-ink-2">Adds SSO, an audit log and 10 more seats.</p>
        <p className="mt-4 text-[26px] font-semibold tracking-[-0.02em] tabular-nums">
          $12<span className="text-[13px] font-normal text-ink-2"> per seat a month</span>
        </p>
        <div className="mt-4 flex gap-2">
          <Button tabIndex={-1}>Upgrade</Button>
          <Button tabIndex={-1} variant="ghost">
            Compare plans
          </Button>
        </div>
      </div>
    </div>
  );
}

const RULES = [
  ["No gradients, no glow.", "Surfaces are white, grey or black. Depth comes from a 1px border and a soft shadow."],
  ["Colour means state.", "Green is done, amber is in progress, red is destructive. Label dots are the only decoration."],
  ["One main action.", "A view has one ink button. Every other button is grey or outlined."],
  ["Mono only for data.", "IDs, dates, times, file names and keys. Everything else is Instrument Sans."],
];

export function Compare() {
  return (
    <Section id="why">
      <Heading title="Same card, two kits." detail="One looks generated. The other follows four rules." />
      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <figure className="flex flex-col rounded-card border border-line bg-surface p-2 shadow-card">
          <div className="h-[300px]">
            <Generated />
          </div>
          <figcaption className="flex items-center gap-2 px-3 pt-3 pb-1.5 text-[13.5px] text-ink-2">
            <XIcon className="size-4 text-danger-ink" />
            Gradient text, glow, three emoji, a button that shouts
          </figcaption>
        </figure>
        <figure className="flex flex-col rounded-card border border-line bg-surface p-2 shadow-card">
          <div className="h-[300px]">
            <PlainVersion />
          </div>
          <figcaption className="flex items-center gap-2 px-3 pt-3 pb-1.5 text-[13.5px] text-ink-2">
            <CheckIcon className="size-4 text-ok-ink" />
            The price, what you get, one main action
          </figcaption>
        </figure>
      </div>
      <ol className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {RULES.map(([title, text], n) => (
          <li key={title}>
            <span className="font-mono text-[12px] text-ink-2">0{n + 1}</span>
            <h3 className="mt-2 text-[15px] font-medium">{title}</h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
