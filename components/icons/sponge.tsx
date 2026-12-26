import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M3.5 4.5h9c1.24 0 2 .76 2 2v2.75h-13v-2.75c0-1.24 .76-2 2-2Z", low: true },
  { part: "holes", as: "line", d: "M4.5 6.75h.1M7.5 7.1h.1M11 6.5h.1", cut: true },
  { part: "bottom", as: "body", d: "M1.5 9.25h13v1.25c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-1.25Z", joined: true, stone: true },
]

/* It is squeezed. */
const squeezed = stretchY(0.82, "8px 12.25px")
const motion: IconMotion = {
  top: squeezed,
  holes: squeezed,
  bottom: squeezed,
}

function SpongeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SpongeIcon }
