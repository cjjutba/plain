import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M4.25 1.5h7.5c1.71 0 2.75 1.05 2.75 2.75v7.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-7.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "mark", as: "line", d: "M4 8.25a4 4 0 0 1 8 0Z", cut: true, joined: true, stone: true },
  { part: "stick", as: "line", d: "M8 8.5v2.4a1.1 1.1 0 0 0 2.2 0M8 3.25v.9", cut: true },
]

/* The umbrella opens. */
const motion: IconMotion = {
  box: settle(0.2),
  mark: stretch(0.7, "8px 8.25px"),
  stick: settle(0.2),
}

function KeepDryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KeepDryIcon }
