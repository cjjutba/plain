import { RESULTS } from "@/lib/skills";
import { cn } from "@/lib/utils";

import { Heading } from "./frame";

/* Real pages from our own test, both by the same agent. Never swap in a drawing. */
const PICTURES = [
  { src: "/skill-pictures/invoices-without.avif", label: "Without", alt: "An invoices page on a phone. The table is wider than the card, so the amounts are cut off." },
  { src: "/skill-pictures/invoices-with.avif", label: "With skills", alt: "The same page on a phone. Each invoice is a row with its whole amount, status and a Delete button." },
];

/** What changed when the same agent had the skills: one page as a picture, and all six in numbers. */
export function SkillTest({ className }: { className?: string }) {
  const cell = "py-4 text-right font-normal tabular-nums";
  return (
    <section className={cn("grid items-center gap-x-20 gap-y-12 lg:grid-cols-2", className)}>
      <div>
        <Heading title="Same agent, same request." detail="Fewer mistakes." />
        <table className="mt-8 w-full border-collapse text-[15px]">
          <thead className="text-[14px] text-ink-2">
            <tr className="border-b border-line">
              <th scope="col" className="pb-3 text-left font-normal">
                Pages that
              </th>
              <th scope="col" className="w-22 pb-3 text-right font-normal">
                Without
              </th>
              <th scope="col" className="w-26 pb-3 text-right font-normal">
                With skills
              </th>
            </tr>
          </thead>
          <tbody>
            {RESULTS.map((row) => (
              <tr key={row.title} className="border-b border-line">
                <th scope="row" className="py-4 pr-3 text-left font-normal">
                  {row.title}
                </th>
                <td className={cn(cell, "text-ink-2")}>
                  {row.without} of {row.of}
                </td>
                <td className={cn(cell, "font-medium")}>
                  {row.with} of {row.of}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-5 max-w-[56ch] text-[13.5px] leading-relaxed text-pretty text-ink-2">
          A small test: three requests to Claude Sonnet 5.6 and Claude Haiku 5.5, checked in Chromium. We redid one page after we fixed a skill. We have not tested other agents.
        </p>
      </div>
      <figure className="mx-auto w-full max-w-[560px]">
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {PICTURES.map((picture) => (
            <div key={picture.src} className="min-w-0">
              <p className="mb-2.5 text-[14px] font-medium">{picture.label}</p>
              {/* eslint-disable-next-line @next/next/no-img-element -- already small, and in the right size */}
              <img src={picture.src} alt={picture.alt} width={780} height={1280} loading="lazy" decoding="async" className="h-auto w-full rounded-card border border-line" />
            </div>
          ))}
        </div>
        <figcaption className="mt-3 text-[13.5px] text-ink-2">Claude Haiku 5.5, one try each.</figcaption>
      </figure>
    </section>
  );
}
