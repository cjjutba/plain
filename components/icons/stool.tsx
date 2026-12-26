import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "seat", as: "body", d: "M4.15 2h7.7c.87 0 1.4 .53 1.4 1.4v.2c0 .87-.53 1.4-1.4 1.4h-7.7c-.87 0-1.4-.53-1.4-1.4v-.2c0-.87 .53-1.4 1.4-1.4Z", joined: true, stone: true },
  { part: "legs", as: "line", d: "M5 5l-1.75 9.5M11 5l1.75 9.5M4.1 10.25h7.8" },
]

/* It turns. */
const motion: IconMotion = {
  seat: stretch(0.9),
  legs: settle(0.2),
}

function StoolIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StoolIcon }
