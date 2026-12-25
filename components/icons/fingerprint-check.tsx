import { Icon, draw, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "outer", as: "line", d: "M1.6 9.9c.25-.65.4-1.35.4-2.15a4.75 4.75 0 0 1 8.35-3.1" },
  { part: "middle", as: "line", d: "M2.9 12.75C3.9 11.3 4.4 9.65 4.4 7.75a2.35 2.35 0 0 1 4.7 0v.5" },
  { part: "core", as: "line", d: "M6.75 7.75c0 2.5-.6 4.6-1.85 6.4" },
  { part: "mark", as: "line", d: "M8.75 12.1l1.85 1.85 3.75-4.2", stone: true },
]

/* It knows you. */
const motion: IconMotion = {
  outer: pop(1.05),
  middle: pop(0.95),
  core: settle(0.3),
  mark: draw({ delay: 80 }),
}

function FingerprintCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FingerprintCheckIcon }
