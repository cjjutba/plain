import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tray", as: "line", d: "M2 10.5c.2 2.4 1.65 3.65 4.2 3.65h3.6c2.55 0 4-1.25 4.2-3.65" },
  { part: "arrow", as: "line", d: "M8 1.9v8.35", stone: true },
  { part: "arrow", as: "line", d: "M11.6 7.1C9.84 7.63 8.64 8.69 8 10.5C7.36 8.69 6.16 7.63 4.4 7.1", stone: true },
]

/* The arrow winds up and drops. The tray gives under it and both spring back. */
const motion: IconMotion = {
  arrow: nudge(0, 1.6),
  tray: settle(0.8, { delay: 170 }),
}

function DownloadIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DownloadIcon }
