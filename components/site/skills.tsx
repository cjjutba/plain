import { Heading } from "@/components/site/frame";

const SKILLS = [
  ["Design rules", "New pages match the ones you have."],
  ["Kill AI slop", "Replaces generic layouts and empty words."],
  ["Build a screen", "Loading, empty, failed and saving included."],
  ["Test like a real user", "Uses the page by keyboard and phone."],
];

/* Real pages from our own test, both by the same agent. Never swap in a drawing. */
const PICTURES = [
  { src: "/skills/invoices-without.avif", label: "Without the skills", alt: "An invoices page on a phone. The table is wider than the card, so the amounts are cut off." },
  { src: "/skills/invoices-with.avif", label: "With the skills", alt: "The same page on a phone. Each invoice is a row with its whole amount, status and a Delete button." },
];

/** The agent skills that come with Pro, and one page made without and with them. */
export function Skills() {
  return (
    <>
      <Heading title="Your agent builds the next page." detail="Four skills show it how, from the design to the test." />
      <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <dl className="grid content-start gap-7">
          {SKILLS.map(([title, text]) => (
            <div key={title}>
              <dt className="text-[16px] font-medium">{title}</dt>
              <dd className="mt-1 max-w-[52ch] text-[15px] leading-relaxed text-pretty text-ink-2">{text}</dd>
            </div>
          ))}
        </dl>
        <figure>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {PICTURES.map((picture) => (
              <div key={picture.src} className="min-w-0">
                <p className="mb-2.5 text-[14px] font-medium">{picture.label}</p>
                {/* eslint-disable-next-line @next/next/no-img-element -- already small, and in the right size */}
                <img src={picture.src} alt={picture.alt} width={780} height={1280} loading="lazy" decoding="async" className="h-auto w-full rounded-card border border-line" />
              </div>
            ))}
          </div>
          <figcaption className="mt-3 text-[13.5px] leading-relaxed text-ink-2">The same request to Claude Haiku 5.5, one try each.</figcaption>
        </figure>
      </div>
    </>
  );
}
