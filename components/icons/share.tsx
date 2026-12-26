import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M5.75 7l4.5-2.5M5.75 9l4.5 2.5", low: true },
  { part: "sender", as: "body", d: "M6 8a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true },
  { part: "top", as: "body", d: "M14 3.5a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true, stone: true },
  { part: "bottom", as: "body", d: "M14 12.5a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true, stone: true },
]

/* What is shared runs from the sender out to the others, and each one swells as it gets there. */
const motion: IconMotion = {
  sender: pop(0.88, "5.9px 8px"),
  top: pop(1.2, "10.2px 4.5px", { delay: 110 }),
  bottom: pop(1.2, "10.2px 11.5px", { delay: 180 }),
}

function ShareIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShareIcon }
