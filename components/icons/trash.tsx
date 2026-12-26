import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bin", as: "body", d: "M8 4.5L12.5 4.5L11.95 12.1C11.85 13.65 10.95 14.5 9.35 14.5L8 14.5L6.65 14.5C5.05 14.5 4.15 13.65 4.05 12.1L3.5 4.5L8 4.5Z", low: true, joined: true },
  { part: "bin", as: "line", d: "M6.5 7.5v3.75M9.5 7.5v3.75", cut: true },
  { part: "lid", as: "line", d: "M1.75 4.5h12.5M5.5 4.5l.3-1.3c.25-1.1 1-1.7 2.2-1.7s1.95.6 2.2 1.7l.3 1.3", stone: true },
]

/* The lid tips open on its right corner, hangs, and drops shut. The bin takes the knock. */
const motion: IconMotion = {
  lid: tip(16, "13.4px 4.1px"),
  bin: settle(0.5, { delay: 430 }),
}

function TrashIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrashIcon }
