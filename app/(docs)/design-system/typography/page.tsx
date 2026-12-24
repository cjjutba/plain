import type { Metadata } from "next";

import { RADIUS_SECTIONS } from "@/components/docs/design/radius";
import { SPACING_SECTIONS } from "@/components/docs/design/spacing";
import { TYPE_SECTIONS } from "@/components/docs/design/type";
import { DocPage, docMeta } from "@/components/docs/doc";
import { JumpLinks } from "@/components/docs/page";

export const metadata: Metadata = docMeta("/design-system/typography");

const SECTIONS = [...TYPE_SECTIONS, ...SPACING_SECTIONS, ...RADIUS_SECTIONS];

export default function Page() {
  return <DocPage href="/design-system/typography" top={<JumpLinks sections={SECTIONS} />} sections={SECTIONS} />;
}
