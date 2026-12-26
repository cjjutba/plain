import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "flames", as: "line", d: "M2 2v.1M5 2v.1M8 1.25v.1M11 2v.1M14 2v.1", stone: true },
  { part: "arms", as: "line", d: "M2 4.25v1.5C2 9 4.25 11 8 11s6-2 6-5.25v-1.5M5 4.25v1.5C5 7.4 6 8.4 8 8.4s3-1 3-2.65v-1.5M8 3.75V14" },
  { part: "base", as: "line", d: "M5 14.25h6", joined: true },
]

/* The flames flicker. */
const motion: IconMotion = {
  flames: nudge(0, -0.4),
  arms: settle(0.1),
  base: settle(0.1),
}

function MenorahIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MenorahIcon }
