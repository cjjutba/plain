import { Icon, hop, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "head", as: "body", d: "M10.1 6.5a2.1 2.1 0 1 1 -4.2 0a2.1 2.1 0 1 1 4.2 0Z", cut: true, stone: true },
  { part: "shoulders", as: "line", d: "M3.9 13c.65-1.75 2.05-2.75 4.1-2.75s3.45 1 4.1 2.75", cut: true },
]

/* The person nods inside the ring. */
const motion: IconMotion = {
  ring: pop(0.95),
  head: hop(0.8, "8px 8.6px"),
  shoulders: settle(0.4, { delay: 80 }),
}

function CircleUserIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleUserIcon }
