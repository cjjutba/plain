import { Icon, beat, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5.5 4.75V4c0-1.6.95-2.5 2.5-2.5s2.5.9 2.5 2.5v.75" },
  { part: "bag", as: "body", d: "M4.4 4.75h7.2c.9 0 1.4.45 1.5 1.35l.7 5.9c.2 1.6-.6 2.5-2.2 2.5H4.4c-1.6 0-2.4-.9-2.2-2.5l.7-5.9c.1-.9.6-1.35 1.5-1.35Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M8 8.02C8.25 7.5 8.74 7.19 9.26 7.19C10.1 7.19 10.73 7.86 10.73 8.76C10.73 10.02 9.76 11.07 8.38 11.95C8.25 12.04 8.13 12.08 8 12.08C7.87 12.08 7.75 12.04 7.62 11.95C6.24 11.07 5.27 10.02 5.27 8.76C5.27 7.86 5.9 7.19 6.74 7.19C7.27 7.19 7.75 7.5 8 8.02Z", cut: true, stone: true },
]

/* The heart beats. */
const resting = settle(0.4)
const motion: IconMotion = {
  handle: [resting, stretchY(1.2, "8px 4.75px")],
  bag: resting,
  mark: beat("8px 9.6px"),
}

function BagHeartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BagHeartIcon }
