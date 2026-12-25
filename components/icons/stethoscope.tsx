import { Icon, beat, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tubes", as: "line", d: "M4.75 1.5H4C3 1.5 2.5 2 2.5 3v3a3.75 3.75 0 0 0 7.5 0V3c0-1-.5-1.5-1.5-1.5h-.75" },
  { part: "hose", as: "line", d: "M6.25 9.75v1.5a3.25 3.25 0 0 0 6.5 0V9" },
  { part: "chest", as: "body", d: "M14.5 7.25a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", stone: true },
]

/* The chest piece is pressed down and listens. */
const motion: IconMotion = {
  tubes: swing(-3, "6.25px 9.75px"),
  hose: settle(0.4, { delay: 60 }),
  chest: beat(),
}

function StethoscopeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StethoscopeIcon }
