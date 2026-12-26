import { Icon, draw, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bell", as: "body", d: "M8 1.5C10.7 1.5 12.5 3.4 12.5 6.1L12.5 6.9C12.5 8.5 12.9 9.6 13.7 10.6C14.2 11.2 13.9 12 13.1 12L8 12L2.9 12C2.1 12 1.8 11.2 2.3 10.6C3.1 9.6 3.5 8.5 3.5 6.9L3.5 6.1C3.5 3.4 5.3 1.5 8 1.5Z" },
  { part: "clapper", as: "line", d: "M6.25 14.25c1.05.6 2.45.6 3.5 0", low: true },
  { part: "slash", as: "line", d: "M2 2l12 12", over: true, stone: true },
]

/* The line is drawn across again, and it drags the bell along a little. */
const motion: IconMotion = {
  slash: draw(),
  bell: swing(5, "8px 1.75px", { delay: 120 }),
  clapper: swing(8, "8px 1.75px", { delay: 200 }),
}

function BellOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BellOffIcon }
