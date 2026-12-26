import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lid", as: "body", d: "M4.3 1.5h7.4c.5 0 .8 .3 .8 .8v.9c0 .5-.3 .8-.8 .8h-7.4c-.5 0-.8-.3-.8-.8v-.9c0-.5 .3-.8 .8-.8Z", low: true },
  { part: "jar", as: "body", d: "M4.25 4h7.5c1.5.55 2.25 1.5 2.25 3v4.5c0 2-1 3-3 3H5c-2 0-3-1-3-3V7c0-1.5.75-2.45 2.25-3Z", low: true, joined: true },
  { part: "honey", as: "line", d: "M2.25 7.75h2.5v1.5c0 1.2 1.75 1.2 1.75 0v-1.5h7.25", cut: true, stone: true },
]

/* A drip runs down. */
const motion: IconMotion = {
  lid: settle(0.6),
  jar: settle(0.3),
  honey: nudge(0, 0.7),
}

function HoneyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HoneyIcon }
