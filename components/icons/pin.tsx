import { Icon, act, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "needle", as: "line", d: "M6.74 9.38l-2.75 3.93", low: true, stone: true },
  { part: "pin", as: "body", d: "M11.28 2.89L12.93 4.04C13.6 4.51 13.61 5.34 12.94 5.87L11.44 7.1C11.14 7.36 11.02 7.69 11.12 8.05L11.42 9.38C11.71 10.81 10.31 11.88 9.1 11.03L6.74 9.38L4.38 7.72C3.16 6.87 3.69 5.19 5.13 4.97L6.48 4.8C6.86 4.77 7.13 4.55 7.27 4.18L7.91 2.35C8.18 1.54 8.96 1.26 9.63 1.73L11.28 2.89Z", joined: true },
]

/* It is pulled out and pressed back in. */
const pulling = act({ x: 0.9, y: -1.25 })
const motion: IconMotion = {
  pin: pulling,
  needle: pulling,
}

function PinIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PinIcon }
