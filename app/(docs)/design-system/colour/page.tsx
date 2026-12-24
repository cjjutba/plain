import type { Metadata } from "next";

import { COLOUR_SECTIONS } from "@/components/docs/design/colour";
import { LAYER_SECTIONS } from "@/components/docs/design/layers";
import { SHADOW_SECTIONS } from "@/components/docs/design/shadows";
import { DocPage, docMeta } from "@/components/docs/doc";
import { JumpLinks } from "@/components/docs/page";

export const metadata: Metadata = docMeta("/design-system/colour");

const SECTIONS = [...COLOUR_SECTIONS, ...SHADOW_SECTIONS, ...LAYER_SECTIONS];

export default function Page() {
  return <DocPage href="/design-system/colour" top={<JumpLinks sections={SECTIONS} />} sections={SECTIONS} />;
}
