import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plunger", as: "line", d: "M10.58 5.42l2.14-2.14M11.73 1.64l2.63 2.63", stone: true },
  { part: "barrel", as: "body", d: "M9.59 4.43l1.97 1.97c.41 .41 .41 .91 0 1.32l-3.95 3.95c-.41 .41-.91 .41-1.32 0l-1.97-1.97c-.41-.41-.41-.91 0-1.32l3.95-3.95c.41-.41 .91-.41 1.32 0Z", low: true },
  { part: "marks", as: "line", d: "M7.29 5.75l1.32 1.32M5.65 7.39l1.32 1.32", cut: true },
  { part: "needle", as: "line", d: "M5.16 10.84l-2.47 2.47" },
]

/* The plunger goes in and the needle follows. */
const motion: IconMotion = {
  plunger: nudge(-1.2, 1.2),
  barrel: nudge(-0.5, 0.5, { delay: 60 }),
  marks: nudge(-0.5, 0.5, { delay: 60 }),
  needle: nudge(-0.5, 0.5, { delay: 60 }),
}

function SyringeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SyringeIcon }
