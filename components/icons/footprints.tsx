import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M3.5 5.1c0-2 .85-3.6 2.15-3.6 1.35 0 2.1 1.35 2.1 3.1 0 1.45-.75 2.3-.75 3.65H4.25C4.25 7 3.5 6.4 3.5 5.1Z", low: true },
  { part: "left", as: "body", d: "M4.25 10.25H7v.6c0 .85-.55 1.4-1.35 1.4s-1.4-.55-1.4-1.4Z", low: true },
  { part: "right", as: "body", d: "M12.5 7.6c0-2-.85-3.6-2.15-3.6-1.35 0-2.1 1.35-2.1 3.1 0 1.2.65 2 .75 3.15h2.75c0-1.1.75-1.35.75-2.65Z", joined: true, stone: true },
  { part: "right", as: "body", d: "M11.75 12.4H9v.7c0 .85.55 1.4 1.35 1.4s1.4-.55 1.4-1.4Z", stone: true },
]

/* One step, then the other. */
const motion: IconMotion = {
  left: nudge(0, -0.9),
  right: nudge(0, -0.9, { delay: 140 }),
}

function FootprintsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FootprintsIcon }
