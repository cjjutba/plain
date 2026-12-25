import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "map", as: "body", d: "M1.5 4.25c0-.85.5-1.35 1.35-1.1 1.75.6 3.4.6 5.15 0 1.75-.6 3.4-.6 5.15 0 .9.3 1.35.8 1.35 1.6v7c0 .85-.5 1.35-1.35 1.1-1.75-.6-3.4-.6-5.15 0-1.75.6-3.4.6-5.15 0-.9-.3-1.35-.8-1.35-1.6Z", low: true },
  { part: "path", as: "line", d: "M4 10.25c.75-1.75 1.75-.25 2.6-1.4.6-.85.3-1.6 1.4-2.1", cut: true, lined: true },
  { part: "path", as: "line", d: "M4 10.25h.1M5.9 9.4h.1M7.4 7.6h.1", cut: true, filled: true },
  { part: "spot", as: "line", d: "M9.65 5.65l2.2 2.2M11.85 5.65l-2.2 2.2", cut: true, stone: true },
]

/* The way is found. */
const motion: IconMotion = {
  map: settle(0.3),
  path: settle(0.3),
  spot: pop(1.3, "10.75px 6.75px"),
}

function TreasureMapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TreasureMapIcon }
