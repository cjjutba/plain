import type { Metadata } from "next";

import { COLUMN, GUTTER } from "@/components/site/frame";
import { PageTop } from "@/components/site/page-top";
import { ProBadge } from "@/components/site/pro-badge";
import { SkillTest } from "@/components/site/skill-test";
import { SKILL_ART } from "@/components/site/skill-art";
import { UnlockPro } from "@/components/site/unlock-pro";
import { SKILLS } from "@/lib/skills";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Skills",
  description: `${SKILLS.length} skills for your coding agent, in Plain Pro: ${SKILLS.map(({ title }) => title.replace(/^[A-Z](?=[a-z])/, (letter) => letter.toLowerCase())).join(", ")}.`,
};

export default function SkillsPage() {
  return (
    <section className="pt-12 pb-20 sm:pt-18 sm:pb-32">
      <PageTop title="Teach your agent good design" text={`${SKILLS.length} skills for your coding agent, included in Pro.`}>
        <UnlockPro />
      </PageTop>
      <div className={cn(GUTTER, "mt-10 sm:mt-14")}>
        <div className={COLUMN}>
          <ul className="grid gap-x-5 gap-y-10 md:grid-cols-2">
            {SKILLS.map(({ id, title, text }) => (
              <li key={id} id={id} className="min-w-0 scroll-mt-20">
                <div className="flex h-[300px] items-center justify-center overflow-hidden rounded-[28px] bg-fill p-4 sm:h-[400px] sm:p-7">{SKILL_ART[id]}</div>
                <h2 className="mt-4 flex items-center gap-2 text-[17px] font-medium">
                  {title} <ProBadge small />
                </h2>
                <p className="mt-0.5 text-[15px] text-ink-2">{text}</p>
              </li>
            ))}
          </ul>
          <SkillTest className="mt-24 sm:mt-32" />
        </div>
      </div>
    </section>
  );
}
