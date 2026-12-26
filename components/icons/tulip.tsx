import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bloom", as: "body", d: "M4.5 2.6c0-.7.55-.95 1.05-.5L6.6 3l.85-1.05c.35-.45.75-.45 1.1 0L9.4 3l1.05-.9c.5-.45 1.05-.2 1.05.5v2.15c0 2.2-1.35 3.5-3.5 3.5s-3.5-1.3-3.5-3.5Z", joined: true, stone: true },
  { part: "leaves", as: "body", d: "M8 14.25c-2.9 0-4.6-1.35-4.75-4.25C6 10.1 7.9 11.4 8 14.25Z", low: true, joined: true },
  { part: "leaves", as: "body", d: "M8 14.25c2.9 0 4.6-1.35 4.75-4.25C10 10.1 8.1 11.4 8 14.25Z", low: true, joined: true },
  { part: "stem", as: "line", d: "M8 8.5v6" },
]

/* It nods on its stem. */
const motion: IconMotion = {
  bloom: swing(8, "8px 14px"),
  stem: swing(8, "8px 14px"),
  leaves: settle(0.3),
}

function TulipIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TulipIcon }
