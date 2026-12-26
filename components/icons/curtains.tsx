import { Icon, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M2.5 1.75h4.75c0 5-1 7-2.25 8.25l.75 4H2.5Z", low: true, joined: true },
  { part: "right", as: "body", d: "M13.5 1.75H8.75c0 5 1 7 2.25 8.25l-.75 4h3.25Z", low: true, joined: true },
  { part: "rail", as: "line", d: "M1.5 1.75h13" },
  { part: "leftTie", as: "line", d: "M2.5 10H5", cut: true, stone: true },
  { part: "rightTie", as: "line", d: "M11 10h2.5", cut: true, stone: true },
]

/* They are drawn open. */
const motion: IconMotion = {
  left: stretch(0.86, "2.5px 8px"),
  leftTie: stretch(0.86, "2.5px 8px"),
  right: stretch(0.86, "13.5px 8px"),
  rightTie: stretch(0.86, "13.5px 8px"),
}

function CurtainsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CurtainsIcon }
