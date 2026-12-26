import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { Heading } from "@/components/site/frame";

import { SlopCompare } from "./skill-art";

/** The agent skills on the page about Pro: one page before and after them. /skills says the rest. */
export function Skills() {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <Heading title="Your agent builds the next page." detail="Four skills show it how." />
        <Link href="/skills" className="inline-flex items-center gap-1.5 rounded-sm text-[15px] font-medium underline-offset-4 hover:underline focus-ring">
          See the skills
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
      <div className="mt-10 rounded-[28px] bg-fill p-4 sm:px-10 sm:py-12">
        <SlopCompare className="mx-auto max-w-[760px] rounded-card border border-line" />
      </div>
    </>
  );
}
