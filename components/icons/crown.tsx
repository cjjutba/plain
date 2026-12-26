import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "crown", as: "body", d: "M2.6 5.1c-.15-.8.55-1.2 1.15-.7l1.6 1.35c.4.35.85.25 1.1-.2L7.3 3.2c.35-.65 1.05-.65 1.4 0l.85 2.35c.25.45.7.55 1.1.2l1.6-1.35c.6-.5 1.3-.1 1.15.7l-.95 5.1c-.1.55-.45.8-1 .8h-6.9c-.55 0-.9-.25-1-.8Z" },
  { part: "band", as: "line", d: "M4 13.75h8", low: true, stone: true },
]

/* The crown is tossed and lands. */
const motion: IconMotion = {
  crown: hop(1.4, "8px 11px"),
  band: settle(0.4, { delay: 430 }),
}

function CrownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CrownIcon }
