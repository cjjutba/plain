import { Icon, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "line", d: "M10.35 6.1A2.95 2.95 0 1 0 10.35 9.9", cut: true, stone: true },
]

/* It is claimed. */
const motion: IconMotion = {
  ring: settle(0.3),
  mark: twist(-30),
}

function CopyrightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CopyrightIcon }
