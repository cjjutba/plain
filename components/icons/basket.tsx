import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handles", as: "line", d: "M4.25 6.5l2.25-4.25M11.75 6.5L9.5 2.25", stone: true },
  { part: "basket", as: "body", d: "M2.75 6.5h10.5c.9 0 1.4.6 1.2 1.5l-1.05 4c-.35 1.35-1.05 2-2.4 2H5c-1.35 0-2.05-.65-2.4-2l-1.05-4c-.2-.9.3-1.5 1.2-1.5Z", low: true, joined: true },
  { part: "weave", as: "line", d: "M6 9v2.5M8 9v2.5M10 9v2.5", cut: true },
]

/* The basket swings on its handles. */
const motion: IconMotion = {
  handles: swing(6, "8px 2px"),
  basket: swing(6, "8px 2px"),
  weave: swing(6, "8px 2px"),
}

function BasketIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BasketIcon }
