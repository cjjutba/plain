import { Icon, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M4 3.25L1.5 2.25", stone: true },
  { part: "left", as: "line", d: "M4 4.75l-2.5 1", stone: true },
  { part: "right", as: "line", d: "M12 3.25l2.5-1", stone: true },
  { part: "right", as: "line", d: "M12 4.75l2.5 1", stone: true },
  { part: "lamp", as: "body", d: "M6 5.75V3.5c0-1.3.75-2 2-2s2 .7 2 2v2.25Z" },
  { part: "tower", as: "body", d: "M5.35 6.15C5.38 5.9 5.55 5.75 5.8 5.75L10.2 5.75C10.45 5.75 10.62 5.9 10.65 6.15L11.65 13.71C11.71 14.2 11.45 14.5 10.95 14.5L5.05 14.5C4.55 14.5 4.29 14.2 4.35 13.71Z", low: true, joined: true },
  { part: "stripes", as: "line", d: "M5.4 9h5.2M4.9 11.75h6.2", cut: true },
]

/* The light sweeps round. */
const motion: IconMotion = {
  left: stretch(0.5, "1.5px 4px"),
  right: stretch(0.5, "14.5px 4px", { delay: 140 }),
}

function LighthouseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LighthouseIcon }
