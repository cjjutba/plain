import { Icon, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M2.5 3.5h11M2.5 9.5h11" },
  { part: "others", as: "line", d: "M2.5 6.5h11M2.5 12.5h11", stone: true },
]

/* The lines even out. */
const motion: IconMotion = {
  lines: stretch(0.75),
  others: stretch(0.6, "8px 8px", { delay: 50 }),
}

function AlignJustifyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlignJustifyIcon }
