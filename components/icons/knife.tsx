import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "blade", as: "body", d: "M8.35 10.47l-2.83-2.83l5.02-5.02c.64-.64 1.38-.32 1.41 .57C12.03 5.67 10.9 7.93 8.35 10.47Z", low: true },
  { part: "handle", as: "body", d: "M5.81 7.93l2.26 2.26c.18 .18 .18 .39 0 .57l-2.37 2.37c-.66 .66-1.46 .66-2.12 0l-.71-.71c-.66-.66-.66-1.46 0-2.12l2.37-2.37c.18-.18 .39-.18 .57 0Z", joined: true, stone: true },
  { part: "rivets", as: "line", d: "M5.53 10.47l.07 .07", cut: true },
]

/* It chops. */
const motion: IconMotion = {
  blade: swing(-14, "3px 13px"),
  handle: swing(-14, "3px 13px"),
  rivets: swing(-14, "3px 13px"),
}

function KnifeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KnifeIcon }
