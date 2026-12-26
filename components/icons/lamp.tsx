import { Icon, stretchY, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shade", as: "body", d: "M4.94 2.61C5.23 1.92 5.86 1.5 6.6 1.5L9.4 1.5C10.14 1.5 10.77 1.92 11.06 2.61L13.02 7.33C13.25 7.9 13.02 8.25 12.4 8.25L3.6 8.25C2.98 8.25 2.75 7.9 2.98 7.33Z", joined: true, stone: true },
  { part: "stand", as: "line", d: "M8 8.5v6M5 14.5h6" },
  { part: "chain", as: "line", d: "M10.75 8.5v2.25" },
]

/* The chain is pulled. */
const swaying = swing(3, "8px 14px")
const motion: IconMotion = {
  shade: swaying,
  stand: swaying,
  chain: [swaying, stretchY(1.35, "10.75px 8.25px")],
}

function LampIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LampIcon }
