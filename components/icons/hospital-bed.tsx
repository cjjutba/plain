import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bed", as: "body", d: "M5.75 6h5c2.35 0 3.75 1.25 3.75 3.25v1.5H5.75Z", low: true, joined: true },
  { part: "frame", as: "line", d: "M1.5 3.5v9.75M1.5 10.75h13v2.5" },
  { part: "head", as: "dot", d: "M5 8.15a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z", stone: true },
  { part: "mark", as: "line", d: "M9.9 7.25v2.3M8.75 8.4h2.3", cut: true },
]

/* The bed is ready. */
const motion: IconMotion = {
  frame: settle(0.1),
  bed: settle(0.4),
  head: settle(0.4),
  mark: beat("9.9px 8.4px"),
}

function HospitalBedIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HospitalBedIcon }
