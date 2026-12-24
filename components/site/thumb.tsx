import type { Mode } from "@/lib/look";
import { THUMB_SIZE, thumbFile, type Thumb as Picture } from "@/lib/thumbs";
import { cn } from "@/lib/utils";

const Img = ({ name, mode, className }: { name: string; mode: Mode; className?: string }) => (
  /* A small AVIF file already, so there is nothing for an image service to do. */
  // eslint-disable-next-line @next/next/no-img-element
  <img src={thumbFile(name, mode)} {...THUMB_SIZE} alt="" loading="lazy" decoding="async" draggable={false} className={cn("block size-full object-cover", className)} />
);

/** The small picture of something in the search. It follows the site's mode, unless what it shows has only one. The hidden one never loads. */
export function Thumb({ name, mode }: Picture) {
  if (mode) return <Img name={name} mode={mode} />;
  return (
    <>
      <Img name={name} mode="light" className="dark:hidden" />
      <Img name={name} mode="dark" className="hidden dark:block" />
    </>
  );
}
