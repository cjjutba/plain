import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M8 1.5C8.4 1.5 8.8 1.6 9.2 1.8L12.3 3.4C13.1 3.8 13.5 4.4 13.5 5.3L13.5 10.7C13.5 11.6 13.1 12.2 12.3 12.6L9.2 14.2C8.8 14.4 8.4 14.5 8 14.5C7.6 14.5 7.2 14.4 6.8 14.2L3.7 12.6C2.9 12.2 2.5 11.6 2.5 10.7L2.5 5.3C2.5 4.4 2.9 3.8 3.7 3.4L6.8 1.8C7.2 1.6 7.6 1.5 8 1.5Z", low: true, joined: true },
  { part: "edge", as: "line", d: "M2.9 4.75L7 6.9c.65.35 1.35.35 2 0l4.1-2.15", cut: true },
  { part: "mark", as: "line", d: "M8 9v3.2M6.4 10.6h3.2", cut: true, stone: true },
]

/* One more parcel. */
const motion: IconMotion = {
  box: settle(0.4),
  edge: settle(0.4),
  mark: turn(90, "8px 10.6px"),
}

function PackagePlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PackagePlusIcon }
