import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tray", as: "line", d: "M1.5 10.5v.75c0 2.1 1.15 3.25 3.25 3.25h6.5c2.1 0 3.25-1.15 3.25-3.25v-.75" },
  { part: "arrow", as: "line", d: "M8 1.5v8.75", stone: true },
  { part: "arrow", as: "line", d: "M11.25 7.25L8.45 10.05Q8 10.66 7.55 10.05L4.75 7.25", stone: true },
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
