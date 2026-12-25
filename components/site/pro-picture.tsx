import type { Mode } from "@/lib/look";
import type { Picture, Pictures } from "@/lib/pro";
import { cn } from "@/lib/utils";

/** The pictures of a page on a phone, as the ones that show in light and dark. */
export const phonePictures = ({ phone, phoneDark }: Pictures): Pictures => ({ light: phone, dark: phoneDark });

function Img({ picture, alt, eager, sizes, className }: { picture: Picture; alt: string; eager?: boolean; sizes?: string; className?: string }) {
  return (
    /* The pictures are small AVIF files already, so there is nothing for an image service to do. */
    // eslint-disable-next-line @next/next/no-img-element
    <img srcSet={picture.srcSet} sizes={picture.srcSet && sizes} src={picture.src} width={picture.width} height={picture.height} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={cn("block h-auto w-full", className)} />
  );
}

/**
 * A picture of something in Plain Pro, or of a free screen. It follows the site's light or dark
 * mode, or stays in `mode` for a screen with a look of its own. `sizes` says how
 * wide it is on the page, so a card downloads the small copy.
 */
export function ProPicture({ pictures, mode, alt, eager, sizes = "100vw", className }: { pictures: Pictures; mode?: Mode; alt: string; eager?: boolean; sizes?: string; className?: string }) {
  const { light, dark } = pictures;
  const one = (mode && pictures[mode]) ?? (light && dark ? undefined : (light ?? dark));
  if (one) return <Img picture={one} alt={alt} eager={eager} sizes={sizes} className={className} />;
  if (!light || !dark) return <span className="grid min-h-40 place-items-center text-[13px] text-ink-2">No picture yet</span>;
  /* The one that is hidden never loads when it is lazy. */
  return (
    <>
      <Img picture={light} alt={alt} sizes={sizes} className={cn(className, "dark:hidden")} />
      <Img picture={dark} alt={alt} sizes={sizes} className={cn(className, "hidden dark:block")} />
    </>
  );
}

/**
 * A block or a component, which has a picture of any shape. It stands in the middle, and the same picture,
 * so large that only the colour at its right side shows, fills the rest. So there is no box inside a box.
 */
export function PartPicture({ className, imageClassName, alt, ...picture }: React.ComponentProps<typeof ProPicture> & { imageClassName?: string }) {
  return (
    <span className={cn("relative grid place-items-center overflow-hidden bg-fill after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line", className)}>
      <span aria-hidden="true" className="absolute inset-0">
        <ProPicture {...picture} alt="" className="h-full origin-[99.2%_50%] scale-[160]" />
      </span>
      {/* The box a part was cut out of can leave a thin line on the edge of its picture. */}
      <ProPicture {...picture} alt={alt} className={cn("relative min-h-0 w-auto max-w-full object-contain [clip-path:inset(3px_round_14px)]", imageClassName)} />
    </span>
  );
}
