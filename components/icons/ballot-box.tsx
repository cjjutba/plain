import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "vote", as: "body", d: "M5.9 1.25h4.2c.56 0 .9 .34 .9 .9v4.45c0 .56-.34 .9-.9 .9h-4.2c-.56 0-.9-.34-.9-.9v-4.45c0-.56 .34-.9 .9-.9Z", stone: true },
  { part: "tick", as: "line", d: "M6.5 4.51l1.01 1.01 1.99 -2.25", cut: true },
  { part: "box", as: "body", d: "M3.25 7.5h9.5c1.09 0 1.75 .67 1.75 1.75v3.5c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-3.5c0-1.08 .67-1.75 1.75-1.75Z", over: true, low: true },
  { part: "slot", as: "line", d: "M5 10h6", cut: true },
]

/* A vote drops in. */
const motion: IconMotion = {
  vote: nudge(0, 1),
  tick: nudge(0, 1),
  box: settle(0.4, { delay: 260 }),
  slot: settle(0.4, { delay: 260 }),
}

function BallotBoxIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BallotBoxIcon }
