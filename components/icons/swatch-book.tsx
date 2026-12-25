import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M6.7 12.8l3.9-9c.4-.95 1.2-1.25 2.1-.85l.7.3c.9.4 1.2 1.2.8 2.1l-2.85 6.6c-.45 1.1-1.2 1.75-2.4 1.9" },
  { part: "front", as: "body", d: "M4 1.9h1.6c1.2 0 2 .8 2 2v7.4c0 1.76-1.04 2.8-2.8 2.8h0c-1.76 0-2.8-1.04-2.8-2.8v-7.4c0-1.2 .8-2 2-2Z", over: true },
  { part: "hole", as: "dot", d: "M3.59 10.9a1.21 1.21 0 1 0 2.42 0a1.21 1.21 0 1 0 -2.41 0Z", cut: true, stone: true },
]

/* The swatches fan out, one after the other, and fold back. */
const motion: IconMotion = {
  back: swing(9, "4.8px 11px"),
  front: swing(-5, "4.8px 11px"),
}

function SwatchBookIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SwatchBookIcon }
