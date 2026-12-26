import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "blade", as: "body", d: "M14.09 2.16l-.17 2.55l-5.94 5.94l-2.38-2.38l5.94-5.94Z", low: true, joined: true },
  { part: "guard", as: "line", d: "M4.25 7.25l4.75 4.75", joined: true, stone: true },
  { part: "edge", as: "line", d: "M11.54 4.71l-2.88 2.88", cut: true },
  { part: "grip", as: "line", d: "M6.45 9.8l-3.05 3.05M2.55 12.34l1.36 1.36" },
]

/* It strikes. */
const motion: IconMotion = {
  blade: swing(-13, "3px 13px"),
  edge: swing(-13, "3px 13px"),
  guard: swing(-13, "3px 13px"),
  grip: swing(-13, "3px 13px"),
}

function SwordIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SwordIcon }
