import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "blades", as: "body", d: "M8.4 6.4C6.3 6.2 4.9 4.9 5 3.2C5.1 1.6 6.9 .9 8.6 1.5c2.1 .75 2 3.3-.2 4.9Z", low: true },
  { part: "blades", as: "body", d: "M9.19 9.15C10.41 7.43 12.23 6.87 13.66 7.8C14.99 8.69 14.7 10.6 13.33 11.77c-1.7 1.44-3.86 .08-4.14-2.62Z", low: true },
  { part: "blades", as: "body", d: "M6.41 8.45C7.29 10.37 6.87 12.23 5.34 13C3.91 13.71 2.4 12.5 2.07 10.73c-.4-2.19 1.86-3.38 4.34-2.28Z", low: true },
  { part: "hub", as: "body", d: "M9 8a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", joined: true, stone: true },
]

/* The blades spin round. */
const motion: IconMotion = {
  blades: turn(120),
  hub: turn(120),
}

function FanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FanIcon }
