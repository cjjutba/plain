import { Icon, stretchY, sway, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tip", as: "line", d: "M8 1v2" },
  { part: "top", as: "body", d: "M8 3C8.7 4.3 10 5 12 5.2C12 6 11.6 6.4 10.9 6.4L8 6.4L5.1 6.4C4.4 6.4 4 6 4 5.2C6 5 7.3 4.3 8 3Z", joined: true, stone: true },
  { part: "walls", as: "line", d: "M5.75 6.4v2.1M10.25 6.4v2.1M4.75 11.9v2.6M11.25 11.9v2.6M3.5 14.5h9" },
  { part: "low", as: "body", d: "M8 8.5L10.75 8.5C11.6 9.6 12.75 10.2 14.5 10.4C14.5 11.4 14 11.9 13.1 11.9L8 11.9L2.9 11.9C2 11.9 1.5 11.4 1.5 10.4C3.25 10.2 4.4 9.6 5.25 8.5L8 8.5Z", low: true, joined: true },
]

/* It stretches up, and its tip sways. */
const growing = stretchY(1.06, "8px 14.5px")
const motion: IconMotion = {
  tip: [growing, sway({ rotate: 8 }, "8px 3px")],
  top: growing,
  walls: growing,
  low: growing,
}

function PagodaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PagodaIcon }
