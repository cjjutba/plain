import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M8.49 1.84l1.06 1.06c.3 .3 .3 .69 0 .99l-1.06 1.06c-.3 .3-.69 .3-.99 0l-1.06-1.06c-.3-.3-.3-.69 0-.99l1.06-1.06c.3-.3 .69-.3 .99 0Z", stone: true },
  { part: "right", as: "body", d: "M13.09 6.44l1.06 1.06c.3 .3 .3 .69 0 .99l-1.06 1.06c-.3 .3-.69 .3-.99 0l-1.06-1.06c-.3-.3-.3-.69 0-.99l1.06-1.06c.3-.3 .69-.3 .99 0Z", low: true },
  { part: "bottom", as: "body", d: "M8.49 11.04l1.06 1.06c.3 .3 .3 .69 0 .99l-1.06 1.06c-.3 .3-.69 .3-.99 0l-1.06-1.06c-.3-.3-.3-.69 0-.99l1.06-1.06c.3-.3 .69-.3 .99 0Z", stone: true },
  { part: "left", as: "body", d: "M3.89 6.44l1.06 1.06c.3 .3 .3 .69 0 .99l-1.06 1.06c-.3 .3-.69 .3-.99 0l-1.06-1.06c-.3-.3-.3-.69 0-.99l1.06-1.06c.3-.3 .69-.3 .99 0Z", low: true },
]

/* The parts come together. */
const motion: IconMotion = {
  top: nudge(0, 0.6),
  right: nudge(-0.6, 0),
  bottom: nudge(0, -0.6),
  left: nudge(0.6, 0),
}

function ComponentIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ComponentIcon }
