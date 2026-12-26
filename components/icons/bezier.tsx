import { Icon, nudge, settle, stretch, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "curve", as: "line", d: "M3 11C3 6.5 5 4.25 8 4.25S13 6.5 13 11", joined: true },
  { part: "handles", as: "line", d: "M2.5 4.25h3.75M9.75 4.25h3.75" },
  { part: "points", as: "body", d: "M2.3 11h1.4c.5 0 .8 .3 .8 .8v1.4c0 .5-.3 .8-.8 .8h-1.4c-.5 0-.8-.3-.8-.8v-1.4c0-.5 .3-.8 .8-.8Z", low: true, joined: true },
  { part: "points", as: "body", d: "M12.3 11h1.4c.5 0 .8 .3 .8 .8v1.4c0 .5-.3 .8-.8 .8h-1.4c-.5 0-.8-.3-.8-.8v-1.4c0-.5 .3-.8 .8-.8Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M7.15 2.5h1.7c.56 0 .9 .34 .9 .9v1.7c0 .56-.34 .9-.9 .9h-1.7c-.56 0-.9-.34-.9-.9v-1.7c0-.56 .34-.9 .9-.9Z", over: true, stone: true },
  { part: "ends", as: "line", d: "M1.75 4.25h.1M14.15 4.25h.1", joined: true },
]

/* The curve bends. */
const motion: IconMotion = {
  curve: stretchY(0.95, "8px 12px"),
  handles: stretch(1.06, "8px 4.25px"),
  points: settle(0.1),
  mark: nudge(0, 0.5),
  ends: stretch(1.06, "8px 4.25px"),
}

function BezierIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BezierIcon }
