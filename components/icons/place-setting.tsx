import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plate", as: "body", d: "M11.75 8a3.75 3.75 0 1 1 -7.5 0a3.75 3.75 0 1 1 7.5 0Z", low: true },
  { part: "rim", as: "line", d: "M9.6 8a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", cut: true },
  { part: "fork", as: "line", d: "M2.1 2.5v11M1 2.5v2.9a1.1 1.1 0 0 0 2.2 0V2.5" },
  { part: "knife", as: "line", d: "M13.6 13.5v-11c1 .8 1.4 2.4 1.4 4.25 0 1.5-.4 2.25-1.4 2.25", stone: true },
]

/* The table is set. */
const motion: IconMotion = {
  plate: settle(0.3),
  rim: settle(0.3),
  fork: nudge(0, -0.7),
  knife: nudge(0, 0.7),
}

function PlaceSettingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlaceSettingIcon }
