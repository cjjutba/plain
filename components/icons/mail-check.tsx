import { Icon, act, draw, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "flap", as: "line", d: "M1.98 4.33L6.65 7.7c.85.6 1.85.6 2.7 0L14.02 4.33", lined: true },
  { part: "envelope", as: "body", d: "M7.75 13H4.25C2.55 13 1.5 11.96 1.5 10.25v-4.5C1.5 4.05 2.55 3 4.25 3h7.5c1.71 0 2.75 1.05 2.75 2.75V8.25", fill: "M4.25 3h7.5c1.71 0 2.75 1.05 2.75 2.75V8.25H12c-2.4 0-4.25 1.6-4.25 4V13H4.25C2.55 13 1.5 11.96 1.5 10.25v-4.5C1.5 4.05 2.55 3 4.25 3Z", low: true, joined: true, lined: true },
  { part: "envelope", as: "body", d: "M4.25 3h7.5c1.85 0 2.75.9 2.75 2.75V8H12c-2.4 0-4 1.6-4 4v1H4.25C2.4 13 1.5 12.1 1.5 10.25v-4.5C1.5 3.9 2.4 3 4.25 3Z", low: true, filled: true },
  { part: "lid", as: "body", d: "M4 3h8c1.15 0 1.6 1 .75 1.7L9.5 7.4c-.95.75-2.05.75-3 0L3.25 4.7C2.4 4 2.85 3 4 3Z", over: true, filled: true },
  { part: "mark", as: "line", d: "M9.75 12.25l1.6 1.6 3.15-3.6", stone: true },
]

/* The envelope lands with its weight and the flap gives. Then the tick is drawn. */
const landing = hop(0.8, "8px 13.5px")
const motion: IconMotion = {
  envelope: landing,
  flap: [...landing, act({ scaleY: -0.2 }, "8px 4.24px", { delay: 60 })],
  lid: [...landing, act({ scaleY: -0.14 }, "8px 2.5px", { delay: 60 })],
  mark: draw({ delay: 60 }),
}

function MailCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MailCheckIcon }
