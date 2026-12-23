"use client";

import { Carousel, CarouselContent, CarouselControls, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const SLIDES = [
  ["Tokens", "One file for every colour, size and radius."],
  ["Components", "Each one in a single file that you own."],
  ["Density", "Comfortable for reading, compact for tables."],
  ["Agents", "An MCP server your coding agent can read."],
];

export default function CarouselDemo() {
  return (
    <Carousel aria-label="What is in the kit" className="max-w-[320px]">
      <CarouselContent>
        {SLIDES.map(([title, text], i) => (
          <CarouselItem key={title} aria-label={`${i + 1} of ${SLIDES.length}`}>
            <div className="flex h-[150px] flex-col justify-end rounded-card border border-line bg-surface p-5">
              <p className="font-mono text-[12px] text-ink-2">0{i + 1}</p>
              <p className="mt-1.5 text-[17px] font-semibold tracking-[-0.01em]">{title}</p>
              <p className="mt-1 text-[13.5px] text-ink-2">{text}</p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselDots />
        <CarouselPrevious className="ml-auto" />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  );
}
