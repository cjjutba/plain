import { cn } from "@/lib/utils";

/*
 * The parts the design system pages are built from: a card of token rows,
 * each with a small picture of the value, its name, its class or variable,
 * what it is for, and the value itself.
 */

/** A card holding a list of token rows. */
export function TokenList({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <ul className={cn("grid gap-0.5 overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-card", className)}>{children}</ul>
  );
}

export function TokenRow({
  preview,
  name,
  token,
  note,
  value,
  previewClassName,
  previewStyle,
}: {
  /** The value drawn small, in a 36px tile. */
  preview: React.ReactNode;
  name: React.ReactNode;
  /** The class or variable, in mono. */
  token?: React.ReactNode;
  /** What it is for. */
  note?: React.ReactNode;
  /** The value, on the right. On a phone it moves under the name. */
  value?: React.ReactNode;
  previewClassName?: string;
  previewStyle?: React.CSSProperties;
}) {
  return (
    <li className="group/token grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3.5 gap-y-1.5 rounded-lg px-3 py-2.5 transition-colors hover:bg-hover sm:grid-cols-[auto_minmax(0,1fr)_auto]">
      <span
        aria-hidden
        className={cn("grid size-9 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-page text-ink", previewClassName)}
        style={previewStyle}
      >
        {preview}
      </span>
      <span className="min-w-0">
        <span className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-[14px] font-medium text-ink">{name}</span>
          {token && <span className="font-mono text-[12px] break-all text-ink-2">{token}</span>}
        </span>
        {note && <span className="mt-0.5 block text-[13px] leading-snug text-ink-2">{note}</span>}
      </span>
      {value && (
        <span className="col-start-2 font-mono text-[12px] text-ink-2 sm:col-start-auto sm:text-right">{value}</span>
      )}
    </li>
  );
}

/** A colour square with its value, for the light and dark columns. */
export function Hex({ value, label }: { value: string; label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden className="size-3 shrink-0 rounded-[4px] ring-1 ring-line ring-inset" style={{ background: value }} />
      {label && <span className="text-ink-2">{label}</span>}
      {value}
    </span>
  );
}

/** A small label above a token list, when a section holds more than one. */
export function GroupLabel({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[13px] font-medium text-ink-2">{children}</h3>;
}
