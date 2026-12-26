import { Icon, jiggle, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M1.5 3h2.25l3 6.25" },
  { part: "body", as: "body", d: "M4.25 9.25h7.5c1.75 0 2.75 1 2.75 3h-13c0-2 1-3 2.75-3Z", low: true, joined: true },
  { part: "engine", as: "body", d: "M8.65 6.25h2.45c.56 0 .9 .34 .9 .9v1.2c0 .56-.34 .9-.9 .9h-2.45c-.56 0-.9-.34-.9-.9v-1.2c0-.56 .34-.9 .9-.9Z", joined: true, stone: true },
  { part: "wheels", as: "body", d: "M5.85 12.75a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", over: true, low: true },
  { part: "wheels", as: "body", d: "M13.35 12.75a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", over: true, low: true },
]

/* It cuts a strip. */
const cutting = nudge(0.9, 0)
const motion: IconMotion = {
  handle: cutting,
  body: cutting,
  engine: [cutting, jiggle(4, "9.9px 9.25px")],
  wheels: cutting,
}

function LawnMowerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LawnMowerIcon }
