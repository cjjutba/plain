import { Icon, draw, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bell", as: "body", d: "M8 1.75c-2.7 0-4.4 1.9-4.5 4.5-.05 1.5-.5 2.4-1.1 3.3-.8 1.2-.2 2.2 1.2 2.2h8.8c1.4 0 2-1 1.2-2.2-.6-.9-1.05-1.8-1.1-3.3-.1-2.6-1.8-4.5-4.5-4.5Z" },
  { part: "clapper", as: "dot", d: "M7.75 14.25a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" },
  { part: "slash", as: "line", d: "M2.4 2.6c3.4 4 6.9 7.5 11.2 10.8", over: true, stone: true },
]

/* The line is drawn across again, and it drags the bell along a little. */
const motion: IconMotion = {
  slash: draw(16),
  bell: swing(5, "8px 1.75px", { delay: 120 }),
  clapper: swing(8, "8px 1.75px", { delay: 150 }),
}

function BellOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BellOffIcon }
