import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "blade", as: "line", d: "M7.9 8.1l5.6-5.6M11.25 4.75l2 2", low: true },
  { part: "bow", as: "body", d: "M9 10.75a3.75 3.75 0 1 1 -7.5 0a3.75 3.75 0 1 1 7.5 0Z", joined: true },
  { part: "hole", as: "dot", d: "M5.6 11.25a.85 .85 0 1 1 -1.7 0a.85 .85 0 1 1 1.7 0Z", cut: true, stone: true },
]

/* It gets a grip, turns in the lock and springs back. */
const motion: IconMotion = {
  blade: swing(-14, "5.25px 10.75px"),
  bow: swing(-14, "5.25px 10.75px"),
  hole: swing(-14, "5.25px 10.75px"),
}

function KeyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KeyIcon }
