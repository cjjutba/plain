import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "body", d: "M13.3 2.7l0 0c.62 .62 .62 1.36 0 1.98l-1.38 1.38c-.62 .62-1.36 .62-1.98 0l0 0c-.62-.62-.62-1.36 0-1.98l1.38-1.38c.62-.62 1.36-.62 1.98 0Z", joined: true, stone: true },
  { part: "neck", as: "line", d: "M9.94 6.06l-1.41 1.41" },
  { part: "blade", as: "body", d: "M3.55 13.07C3.06 13.18 2.82 12.94 2.93 12.45L4 7.05C4.12 6.49 4.5 6.04 5.03 5.85L5.75 5.58C6.16 5.44 6.6 5.54 6.9 5.84L10.16 9.1C10.46 9.4 10.56 9.84 10.42 10.25L10.15 10.97C9.96 11.5 9.51 11.88 8.95 12Z", low: true, joined: true },
]

/* It smooths the mortar. */
const motion: IconMotion = {
  handle: nudge(-0.9, 0.9),
  neck: nudge(-0.9, 0.9),
  blade: nudge(-0.9, 0.9),
}

function TrowelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrowelIcon }
