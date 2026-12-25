import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mask", as: "body", d: "M8 1.5C11.6 1.5 13.5 3.4 13.5 6.75L13.5 9.5C13.5 12.6 11.4 14.5 8 14.5C4.6 14.5 2.5 12.6 2.5 9.5L2.5 6.75C2.5 3.4 4.4 1.5 8 1.5Z", low: true },
  { part: "window", as: "body", d: "M5.5 5.5h5c.62 0 1 .38 1 1v1.5c0 .62-.38 1-1 1h-5c-.62 0-1-.38-1-1v-1.5c0-.62 .38-1 1-1Z", cut: true, stone: true },
  { part: "vents", as: "line", d: "M7 12h2", cut: true },
]

/* The visor drops. */
const motion: IconMotion = {
  mask: nudge(0, 0.8),
  window: nudge(0, 0.8),
  vents: nudge(0, 0.8),
}

function WeldingMaskIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WeldingMaskIcon }
