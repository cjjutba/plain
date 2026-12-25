import { Icon, pop, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "feet", as: "line", d: "M4.5 13.5v1.25M11.5 13.5v1.25", low: true },
  { part: "safe", as: "body", d: "M4.25 1.5h7.5c1.71 0 2.75 1.05 2.75 2.75v6.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-6.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "dial", as: "body", d: "M10.25 7.5a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", cut: true, stone: true },
  { part: "spokes", as: "line", d: "M8 3.75v1.5M8 9.75v1.5M4.25 7.5h1.5M10.25 7.5h1.5", cut: true },
]

/* The wheel of the safe spins. */
const motion: IconMotion = {
  feet: settle(0.3, { delay: 160 }),
  safe: settle(0.3, { delay: 160 }),
  dial: pop(0.86, "8px 7.5px"),
  spokes: turn(180, "8px 7.5px"),
}

function VaultIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VaultIcon }
