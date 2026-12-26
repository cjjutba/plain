import { Icon, jiggle, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "fuse", as: "line", d: "M10.01 5.13c1-1.43 2.15-.02 3.01-1.25" },
  { part: "spark", as: "line", d: "M14.02 2.45l-.06 .08M15 4.97l.08 .06M11.58 1.84l.08 .06", stone: true },
  { part: "tube", as: "body", d: "M8.66 4.19l2.7 1.89c.56 .39 .66 .97 .27 1.53l-4.76 6.8c-.39 .56-.97 .66-1.53 .27l-2.7-1.89c-.56-.39-.66-.97-.27-1.53l4.76-6.8c.39-.56 .97-.66 1.53-.27Z", low: true, joined: true },
  { part: "bands", as: "line", d: "M6.24 6.16l4.1 2.87M3.66 9.84l4.1 2.87", cut: true, stone: true },
]

/* The fuse fizzes. */
const motion: IconMotion = {
  fuse: settle(0.3),
  spark: pop(1.25, "11px 3px"),
  tube: jiggle(4),
  bands: jiggle(4),
}

function FirecrackerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FirecrackerIcon }
