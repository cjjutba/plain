import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hairs", as: "line", d: "M5.4 3.6L4.6 2M9 2.5l.3-1.5M12.6 4.6l1.4-.9M13.4 8.5l1.6.3M2.6 7.5L1 7.2M3.4 11.4l-1.4.9M7 13.5l-.3 1.5M10.6 12.4l.8 1.6" },
  { part: "body", as: "body", d: "M10.58 3.14l0 0c2.06 1.09 2.64 3.02 1.55 5.07l-1.64 3.09c-1.09 2.06-3.01 2.64-5.07 1.55l0 0c-2.06-1.09-2.64-3.01-1.55-5.07l1.64-3.09c1.09-2.06 3.02-2.64 5.07-1.55Z", low: true, joined: true },
  { part: "spots", as: "line", d: "M8.9 5.9h.1M6.9 8.2h.1M8.4 10.6h.1", cut: true, stone: true },
]

/* It wiggles. */
const motion: IconMotion = {
  hairs: jiggle(8),
  body: jiggle(8),
  spots: jiggle(8),
}

function BacteriaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BacteriaIcon }
