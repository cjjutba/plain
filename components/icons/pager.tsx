import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M4 3.5h8c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "screen", as: "line", d: "M4.6 5.75h6.8c.37 0 .6 .23 .6 .6v1.3c0 .37-.23 .6-.6 .6h-6.8c-.37 0-.6-.23-.6-.6v-1.3c0-.37 .23-.6 .6-.6Z", cut: true },
  { part: "keys", as: "line", d: "M4.75 10.5h.1M11.25 10.5h.1", cut: true },
  { part: "mark", as: "line", d: "M7 10.5h2", cut: true, stone: true },
]

/* It beeps. */
const beeping = jiggle(6)
const motion: IconMotion = {
  case: beeping,
  screen: beeping,
  keys: beeping,
  mark: beeping,
}

function PagerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PagerIcon }
