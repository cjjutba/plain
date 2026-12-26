import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "berry", as: "body", d: "M8 4.25C12 3.6 14 5.2 14 7.5C14 10.4 10.4 14.5 8 14.5C5.6 14.5 2 10.4 2 7.5C2 5.2 4 3.6 8 4.25Z", low: true, joined: true },
  { part: "leaves", as: "line", d: "M8 4V1.5M4.75 2.75C5.4 4.4 6.5 5.1 8 4.75c1.5.35 2.6-.35 3.25-2", stone: true },
  { part: "seeds", as: "line", d: "M5.25 7.75h.1M8 8.5h.1M10.75 7.75h.1M6.6 11h.1M9.4 11h.1", cut: true },
]

/* It bobs, and its leaves lift. */
const bobbing = settle(0.6)
const motion: IconMotion = {
  berry: bobbing,
  leaves: [bobbing, stretchY(1.22, "8px 4.4px")],
  seeds: bobbing,
}

function StrawberryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StrawberryIcon }
