import type { Metadata } from "next";

import { FOCUS_SECTIONS } from "@/components/docs/design/focus";
import { ICON_SECTIONS } from "@/components/docs/design/icons";
import { DocPage, docMeta } from "@/components/docs/doc";
import { JumpLinks } from "@/components/docs/page";

export const metadata: Metadata = docMeta("/design-system/iconography");

const SECTIONS = [...ICON_SECTIONS, ...FOCUS_SECTIONS];

export default function Page() {
  return <DocPage href="/design-system/iconography" top={<JumpLinks sections={SECTIONS} />} sections={SECTIONS} />;
}
