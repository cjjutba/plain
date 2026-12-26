import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "beam", as: "line", d: "M2.5 6.25h11M8 3.5v2.75" },
  { part: "posts", as: "line", d: "M4.75 3.25L4.25 14.5M11.25 3.25l.5 11.25", joined: true },
  { part: "top", as: "line", d: "M1.25 2.5c4.5 1.1 9 1.1 13.5 0", joined: true, stone: true },
]

/* You may pass. */
const motion: IconMotion = {
  top: stretch(1.08, "8px 2.5px"),
  beam: settle(0.25),
}

function ShrineGateIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShrineGateIcon }
