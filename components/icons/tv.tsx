import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "aerial", as: "line", d: "M5 1.75L8 4.5l3-2.75", stone: true },
  { part: "set", as: "body", d: "M4.25 4.5h7.5c1.71 0 2.75 1.05 2.75 2.75v4c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-4c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "knobs", as: "line", d: "M11.75 7.5v.75M11.75 10.25V11", cut: true },
]

/* The aerial shakes and the picture settles. */
const motion: IconMotion = {
  aerial: swing(9, "8px 4.5px"),
  set: settle(0.3),
  knobs: settle(0.3),
}

function TvIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TvIcon }
