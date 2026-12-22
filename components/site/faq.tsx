import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export type QA = { q: string; a: React.ReactNode };

export function Faq({ items }: { items: QA[] }) {
  return (
    <Accordion type="single" collapsible>
      {items.map((f) => (
        <AccordionItem key={f.q} value={f.q}>
          <AccordionTrigger className="py-5 text-[15.5px]">{f.q}</AccordionTrigger>
          <AccordionContent className="max-w-[64ch] pb-6 text-[14.5px]">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
