import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bolt", as: "body", d: "M8.6 2.1c.65-.85 1.75-.45 1.65.65l-.25 2.6c0 .4.2.65.6.65h1.75c1.1 0 1.6 1.05.95 1.9l-5.2 6.1c-.7.8-1.8.35-1.65-.7l.35-2.7c.05-.45-.15-.7-.55-.7H4.4c-1.1 0-1.6-1.05-.9-1.95Z" },
  { part: "spark", as: "dot", d: "M2.2 3.4a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z", stone: true },
]

/* It draws up, strikes and the spark jumps off. */
const motion: IconMotion = {
  bolt: nudge(-0.9, 1.6),
  spark: pop(0.2, "3.4px 3.4px", { delay: 140 }),
}

function ZapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ZapIcon }
