import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cab", as: "line", d: "M3 6.25V2.5h5.5l1.4 4.25M12 6.5V4" },
  { part: "body", as: "body", d: "M8 6.75h4.75c1.15 0 1.75.6 1.75 1.75V11H8.5Z", low: true, joined: true },
  { part: "big", as: "body", d: "M8.75 10.75a3.75 3.75 0 1 1 -7.5 0a3.75 3.75 0 1 1 7.5 0Z", over: true, stone: true },
  { part: "big", as: "body", d: "M6.1 10.75a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", cut: true },
  { part: "small", as: "body", d: "M14.25 12.5a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", over: true },
]

/* It bumps along the field. */
const motion: IconMotion = {
  cab: nudge(0.9, 0),
  body: nudge(0.9, 0),
  big: nudge(0.9, 0, { delay: 30 }),
  small: nudge(0.9, 0, { delay: 30 }),
}

function TractorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TractorIcon }
