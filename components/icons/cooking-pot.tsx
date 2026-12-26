import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lid", as: "line", d: "M8 1.75V3.5M4 5.75c.35-1.5 1.75-2.25 4-2.25s3.65.75 4 2.25Z", stone: true },
  { part: "rim", as: "line", d: "M1.5 7.5h1M13.5 7.5h1" },
  { part: "pot", as: "body", d: "M3 5.75h10c.31 0 .5 .19 .5 .5v5c0 1.86-1.14 3-3 3h-5c-1.86 0-3-1.14-3-3v-5c0-.31 .19-.5 .5-.5Z", low: true, joined: true },
  { part: "shine", as: "line", d: "M5 9v1.25c0 .65.25 1.05.75 1.25", cut: true },
]

/* The lid rattles. */
const motion: IconMotion = {
  lid: jiggle(4, "8px 5.75px"),
  rim: settle(0.2),
  pot: settle(0.2),
  shine: settle(0.2),
}

function CookingPotIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CookingPotIcon }
