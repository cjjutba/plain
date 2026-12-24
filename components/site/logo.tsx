import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex w-fit shrink-0 items-center gap-2 rounded-md text-[16px] font-semibold tracking-[-0.015em] focus-ring">
      <span aria-hidden className="grid size-5 place-items-center rounded-[6px] bg-brand">
        <span className="size-2 rounded-[2px] bg-page" />
      </span>
      Plain
    </Link>
  );
}
