import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { List } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { GroupLabel, TokenList, TokenRow } from "@/components/docs/tokens";
import { Code } from "@/components/site/frame";
import { DURATIONS, EASINGS, OVERLAY_TIMES } from "@/lib/design-tokens";

export const metadata: Metadata = docMeta("/design-system/motion");

/* A dot that crosses its track when the row is hovered, at the given speed and curve. */
function Travel({ ms, ease = "var(--motion-out)" }: { ms: number; ease?: string }) {
  return (
    <span className="relative h-1 w-6 rounded-full bg-line-strong">
      <span
        className="absolute top-1/2 left-0 size-2 -translate-y-1/2 rounded-full bg-ink transition-transform group-hover/token:translate-x-4 motion-reduce:transition-none"
        style={{ transitionDuration: `${ms}ms`, transitionTimingFunction: ease }}
      />
    </span>
  );
}

export default function Page() {
  return (
    <DocPage
      href="/design-system/motion"
      sections={[
        {
          id: "timing",
          title: "Timing",
          body: (
            <>
              <p>
                The smaller the thing and the more often it opens, the faster it moves. Closing is faster than opening. Hover a row to see each
                one.
              </p>
              <TokenList>
                {DURATIONS.map((d) => (
                  <TokenRow key={d.token} preview={<Travel ms={d.ms} />} name={d.name} token={d.cls} note={d.use} value={`${d.ms}ms`} />
                ))}
              </TokenList>
              <GroupLabel>Recipes</GroupLabel>
              <p>Every component uses one of these, so things of the same kind move the same way.</p>
              <TokenList>
                {OVERLAY_TIMES.map((t) => (
                  <TokenRow
                    key={t.name}
                    preview={<Travel ms={t.open} />}
                    name={t.name}
                    note={`${t.how}. ${t.use}.`}
                    value={t.close ? `${t.open} / ${t.close}ms` : `${t.open}ms`}
                  />
                ))}
              </TokenList>
            </>
          ),
        },
        {
          id: "easing",
          title: "Easing",
          body: (
            <>
              <p>Most things use one curve: quick to start and soft to land. The spring is the exception, and only for things you push.</p>
              <TokenList>
                {EASINGS.map((e) => (
                  <TokenRow
                    key={e.token}
                    preview={
                      <svg viewBox="0 0 32 32" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d={e.curve} />
                      </svg>
                    }
                    name={e.name}
                    token={e.cls}
                    note={e.use}
                    value={e.value}
                  />
                ))}
                <TokenRow
                  preview={
                    <span className="h-3.5 w-5 rounded-pill bg-ink transition-transform duration-(--motion-fast) ease-plain group-hover/token:scale-(--motion-press)" />
                  }
                  name="Press"
                  token="active:scale-(--motion-press)"
                  note="How far a button or toggle shrinks while you hold it"
                  value="0.97"
                />
                <TokenRow
                  preview={
                    <span className="size-3.5 rounded-[4px] bg-ink transition-transform duration-(--motion-fast) ease-plain group-hover/token:scale-(--motion-press-sm)" />
                  }
                  name="Small press"
                  token="active:scale-(--motion-press-sm)"
                  note="The same for a checkbox or radio, which needs more to show"
                  value="0.88"
                />
              </TokenList>
            </>
          ),
        },
        {
          id: "rules",
          title: "What moves, and why",
          body: (
            <List
              items={[
                "Motion shows where something came from: a menu grows from its button, a sheet slides from its edge.",
                "Things that open fade in and scale up from just under full size. They leave the same way.",
                "Hover changes colour only, over 120ms. A press shrinks the thing you hold and it springs back. Nothing lifts or tilts under the pointer.",
                "One thing moves between options: tabs and single toggle groups slide one indicator rather than fading two.",
                "Marks draw the way a hand would. A check goes down the short arm and up the long one, a dash goes left to right.",
                "Things that arrive while you work, like a tag, a typed character or an error, arrive with motion. Things already there on first paint stay still.",
                "A highlight that follows the keyboard, like the active menu item, changes at once, so moving through a list never waits.",
                "Nothing moves on a loop except the spinner, the skeleton and a progress bar with no value, which all mean the app is waiting.",
              ]}
            />
          ),
        },
        {
          id: "css",
          title: "CSS only",
          body: (
            <>
              <p>
                Components animate with CSS, using the classes from <Code>tw-animate-css</Code> and the state attributes the primitives set. No
                component needs an animation library, so installing one adds nothing to your bundle.
              </p>
              <Snippet
                name="components/ui/popover.tsx"
                code={`className="transition-none ease-plain
  data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95
  data-[state=open]:duration-(--motion-base)
  data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98]
  data-[state=closed]:duration-(--motion-fast)
  motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-exit-scale:1]!"`}
              />
            </>
          ),
        },
        {
          id: "reduced",
          title: "Reduced motion",
          body: (
            <>
              <p>
                Some people ask their system for less motion. For them, scales, slides and resizes are switched off with{" "}
                <Code>motion-reduce:</Code> classes, the spring lands without overshoot and presses stop shrinking. The spinner pulses instead
                of turning. Fades stay, because a short fade does not move anything.
              </p>
              <p>If you add motion of your own, give it the same switch.</p>
              <Snippet name="tailwind" lang="html" code={`<div class="transition-transform duration-(--motion-base) ease-plain motion-reduce:transition-none">`} />
            </>
          ),
        },
      ]}
    />
  );
}
