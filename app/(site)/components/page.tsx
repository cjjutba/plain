import type { Metadata } from "next";

import { ComponentGrid } from "@/components/site/component-grid";
import { Cta } from "@/components/site/cta";
import { PageHeader, Section } from "@/components/site/frame";

export const metadata: Metadata = {
  title: "Components",
  description: "Thirteen Plain components on Radix, live, with the install command for each.",
};

export default function ComponentsPage() {
  return (
    <>
      <PageHeader
        label="Components"
        title="Thirteen components, finished."
        text="Every card below is the real component. Open the menus, type in the fields, tab through them with the keyboard. Click a name pill to copy its install command."
      />
      <Section>
        <ComponentGrid />
      </Section>
      <Cta />
    </>
  );
}
