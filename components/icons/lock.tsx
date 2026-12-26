import { Icon, swing, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bow", as: "line", d: "M4.75 6.25V4.75a3.25 3.25 0 0 1 6.5 0V6.25", low: true },
  { part: "body", as: "body", d: "M5 6.5h6c1.55 0 2.5 .95 2.5 2.5v3c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-3c0-1.55 .95-2.5 2.5-2.5Z", joined: true },
  { part: "body", as: "line", d: "M8 9.75v1.5", cut: true, stone: true },
]

/* Someone lets go of it: the lock swings from the top of its bow, and the heavy body follows a little later and stays shut. */
const hanging = swing(10, "8px 1.5px")
const motion: IconMotion = {
  bow: hanging,
  body: [hanging, trail(hanging, 3, "8px 6.5px", 60)],
}

function LockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LockIcon }
