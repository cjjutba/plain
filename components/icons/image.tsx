import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M5 2h6c1.95 0 3.25 1.3 3.25 3.25v4c0 2.99-1.76 4.75-4.75 4.75h-3c-2.99 0-4.75-1.76-4.75-4.75v-4c0-1.95 1.3-3.25 3.25-3.25Z" },
  { part: "hill", as: "line", d: "M2.3 10.6c1.2-1.7 2.4-2.55 3.6-2.55 2.3 0 2.9 3.5 5.2 3.5.85 0 1.6-.3 2.4-.95", cut: true },
  { part: "sun", as: "dot", d: "M9.02 5.75a1.38 1.38 0 1 0 2.76 0a1.38 1.38 0 1 0 -2.76 0Z", cut: true, stone: true },
]

/* The sun dips towards the hill and springs back up. */
const motion: IconMotion = {
  sun: nudge(0, 1.7),
  hill: settle(-0.4, { delay: 60 }),
}

function ImageIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ImageIcon }
