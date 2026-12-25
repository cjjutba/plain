"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { Skeleton } from "@/components/ui/skeleton";

import { loadSource, type Source } from "./source";

/* As wide as lines of code, more or less. */
const LINES = ["w-2/5", "w-3/5", "w-1/2", "w-1/4", "w-2/3", "w-1/3", "w-3/5", "w-2/5"];

/** The Code tab of a screen. It gets the file when it opens. */
export function SourceView({ address }: { address: string }) {
  const [source, setSource] = useState<Source>();
  const [failed, setFailed] = useState(false);
  const [trying, setTrying] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let here = true;
    loadSource(address).then(
      (answer) => here && setSource(answer),
      () => here && setFailed(true),
    );
    return () => {
      here = false;
    };
  }, [address]);

  const again = async () => {
    if (trying) return;
    setTrying(true);
    try {
      setSource(await loadSource(address));
    } catch {
      setTrying(false);
    }
  };

  /* The button that was pressed is gone, so focus goes on to the code. */
  useEffect(() => {
    if (source && trying && document.activeElement === document.body) box.current?.querySelector("pre")?.focus({ preventScroll: true });
  }, [source, trying]);

  if (source)
    return (
      <div ref={box}>
        <CodeBlock code={source.text} html={source.html} />
      </div>
    );
  /* As tall as the code, so the page does not move when it comes. */
  if (failed)
    return (
      <div className="flex h-[480px] items-center justify-center gap-3 px-5 text-[15px] text-ink-2">
        <span role="alert">The code did not load.</span>
        <Button size="sm" variant="secondary" aria-disabled={trying || undefined} onClick={again}>
          {trying ? "Trying again" : "Try again"}
        </Button>
      </div>
    );
  return (
    <div className="h-[480px] px-4 py-5">
      <span role="status" className="sr-only">
        Loading the code
      </span>
      {/* A file that comes at once shows no wait. */}
      <div aria-hidden className="grid animate-in gap-3 fill-mode-both delay-200 fade-in-0">
        {LINES.map((width, n) => (
          <Skeleton key={n} className={`h-3 ${width}`} />
        ))}
      </div>
    </div>
  );
}
