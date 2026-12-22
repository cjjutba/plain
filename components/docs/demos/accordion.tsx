"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="free" className="w-full max-w-[380px]">
      <AccordionItem value="free">
        <AccordionTrigger>Is it free?</AccordionTrigger>
        <AccordionContent>Yes. Every component on this page installs at no cost.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="edit">
        <AccordionTrigger>Can I edit the code?</AccordionTrigger>
        <AccordionContent>Yes. The CLI copies the source into your repo, so it is yours to change.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="dark">
        <AccordionTrigger>Does it have dark mode?</AccordionTrigger>
        <AccordionContent>Yes. Every token has a light and a dark value.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
