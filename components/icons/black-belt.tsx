import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "band", as: "body", d: "M2.4 4h11.2c.56 0 .9 .34 .9 .9v1.45c0 .56-.34 .9-.9 .9h-11.2c-.56 0-.9-.34-.9-.9v-1.45c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
  { part: "tails", as: "line", d: "M7 7.75L5 13.75M9 7.75l2 6" },
  { part: "knot", as: "body", d: "M7.25 3.25h1.5c.78 0 1.25 .48 1.25 1.25v2.25c0 .78-.47 1.25-1.25 1.25h-1.5c-.77 0-1.25-.47-1.25-1.25v-2.25c0-.77 .48-1.25 1.25-1.25Z", over: true, stone: true },
]

/* The knot is tied. */
const motion: IconMotion = {
  band: stretch(0.94),
  tails: stretch(0.7, "8px 7px"),
  knot: settle(0.4),
}

function BlackBeltIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BlackBeltIcon }
