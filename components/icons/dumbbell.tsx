import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bar", as: "line", d: "M6.76 9.24l2.47-2.47" },
  { part: "inner", as: "body", d: "M2.17 7.12l.53-.53c.44-.44 .98-.44 1.41 0l5.3 5.3c.44 .44 .44 .98 0 1.41l-.53 .53c-.44 .44-.98 .44-1.41 0l-5.3-5.3c-.44-.44-.44-.98 0-1.41Z", low: true, joined: true },
  { part: "inner", as: "body", d: "M6.59 2.7l.53-.53c.44-.44 .98-.44 1.41 0l5.3 5.3c.44 .44 .44 .98 0 1.41l-.53 .53c-.44 .44-.98 .44-1.41 0l-5.3-5.3c-.44-.44-.44-.98 0-1.41Z", low: true, joined: true },
  { part: "ends", as: "line", d: "M1.64 11.18l3.18 3.18M11.18 1.64l3.18 3.18", stone: true },
]

/* It is lifted twice. */
const motion: IconMotion = {
  bar: nudge(0, -1.1),
  inner: nudge(0, -1.1),
  ends: nudge(0, -1.1),
}

function DumbbellIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DumbbellIcon }
