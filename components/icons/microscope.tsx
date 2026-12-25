import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "base", as: "line", d: "M2.5 14.5h11" },
  { part: "arm", as: "line", d: "M9.6 5.1c2.4.5 3.9 2.3 3.9 4.6 0 2-1 3.7-2.6 4.8M2.5 11.75h5.75" },
  { part: "tube", as: "body", d: "M8.19 2.16l1.69 .62c.64 .23 .89 .77 .66 1.41l-1.21 3.34c-.23 .64-.77 .89-1.41 .66l-1.69-.62c-.64-.23-.89-.77-.66-1.41l1.21-3.34c.23-.64 .77-.89 1.41-.66Z", stone: true },
  { part: "tube", as: "line", d: "M8.78 .25l1.88 .68", stone: true },
  { part: "lens", as: "line", d: "M6.98 8.11l-.6 1.64" },
]

/* It focuses on the slide. */
const motion: IconMotion = {
  base: settle(0.2),
  arm: settle(0.2),
  tube: nudge(-0.35, 0.95),
  lens: nudge(-0.35, 0.95),
}

function MicroscopeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MicroscopeIcon }
