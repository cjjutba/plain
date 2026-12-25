import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rail", as: "line", d: "M1.5 1.75h13" },
  { part: "left", as: "body", d: "M2.5 1.75h4.75c0 5.25-1.35 8-3.25 9.25v2.5c0 .35-.15.5-.5.5h-1Z", low: true },
  { part: "right", as: "body", d: "M13.5 1.75H8.75c0 5.25 1.35 8 3.25 9.25v2.5c0 .35.15.5.5.5h1Z", low: true },
  { part: "ties", as: "line", d: "M2.75 10.75H4M12 10.75h1.25", cut: true, stone: true },
]

/* They are drawn. */
const motion: IconMotion = {
  rail: settle(0.1),
  left: stretch(1.12, "2.5px 8px"),
  right: stretch(1.12, "13.5px 8px"),
  ties: settle(0.2),
}

function CurtainsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CurtainsIcon }
