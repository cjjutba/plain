import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-12">
      <div className="mb-7 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-[17px] font-semibold tracking-[-0.01em]">{title}</h2>
        {note && <p className="text-[13px] text-ink-3">{note}</p>}
      </div>
      {children}
    </section>
  );
}

/** One component demo: a name, a short note, and the live component on a page-coloured stage. */
export function Demo({
  title,
  note,
  className,
  stage,
  children,
}: {
  title: string;
  note?: string;
  className?: string;
  stage?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col", className)}>
      <div className="mb-2.5 flex items-baseline justify-between gap-3 px-1">
        <h3 className="text-[13px] font-medium">{title}</h3>
        {note && <p className="truncate text-[12.5px] text-ink-3">{note}</p>}
      </div>
      <div
        className={cn(
          "flex flex-1 flex-wrap items-center gap-3 rounded-card border border-line bg-page p-6",
          stage,
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function Row({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="flex w-full flex-wrap items-center gap-3">
      {label && <span className="w-16 shrink-0 font-mono text-[11.5px] text-ink-3">{label}</span>}
      {children}
    </div>
  );
}
