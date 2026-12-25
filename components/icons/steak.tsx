import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "steak", as: "body", d: "M6.1 2.5c3-1.05 8.4-.1 8.4 4.1 0 3-2.4 3.1-3.9 4.3-1.4 1.1-2 2.85-4.75 2.85-2.7 0-4.35-1.95-4.35-4.5 0-3.2 1.75-5.75 4.6-6.75Z", low: true },
  { part: "bone", as: "body", d: "M7.5 7.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", cut: true, stone: true },
  { part: "fat", as: "line", d: "M6 11.1c1.6 0 2-1.15 3.1-2 1-.75 2.4-.9 2.75-2", cut: true },
]

/* It sizzles in the pan. */
const motion: IconMotion = {
  steak: jiggle(4),
  bone: jiggle(4),
  fat: jiggle(4),
}

function SteakIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SteakIcon }
