import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letters", as: "line", d: "M2 8l2.1-6h.4l2.1 6M2.75 6h3.1M9.25 2v6h1.9a1.65 1.65 0 0 0 0-3.3 1.35 1.35 0 0 0 0-2.7ZM9.5 4.7h1.75" },
  { part: "tick", as: "line", d: "M6 12l2.25 2.25L13.5 9.5", stone: true },
]

/* The tick is drawn under the word. */
const motion: IconMotion = {
  letters: settle(0.3),
  tick: draw({ delay: 60 }),
}

function SpellCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SpellCheckIcon }
