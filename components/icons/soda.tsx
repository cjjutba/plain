import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "straw", as: "line", d: "M8 4.75l.6-2.3c.15-.65.55-.95 1.2-.95h1.7", stone: true },
  { part: "cup", as: "body", d: "M3.75 5h8.5l-.75 7.4c-.15 1.4-.85 2.1-2.2 2.1H6.7c-1.35 0-2.05-.7-2.2-2.1Z", low: true },
  { part: "rim", as: "line", d: "M2.5 5h11" },
  { part: "line", as: "line", d: "M4.6 9.25h6.8", cut: true },
]

/* The straw is pushed in. */
const motion: IconMotion = {
  straw: nudge(0, 1),
  cup: settle(0.4, { delay: 80 }),
  rim: settle(0.4, { delay: 80 }),
  line: settle(0.4, { delay: 80 }),
}

function SodaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SodaIcon }
