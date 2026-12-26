import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M4.9 1.5c1.1 0 1.65.5 1.9 1.6l1.35 6.4H4.4L2.85 3.4c-.3-1.2.4-1.9 2.05-1.9Z", low: true },
  { part: "seat", as: "body", d: "M5.75 9.5h5.9c.84 0 1.35 .51 1.35 1.35v.05c0 .84-.51 1.35-1.35 1.35h-5.9c-.84 0-1.35-.51-1.35-1.35v-.05c0-.84 .51-1.35 1.35-1.35Z", joined: true, stone: true },
  { part: "base", as: "line", d: "M6 12.25v2.25M11 12.25v2.25M9.75 6.75h2.5" },
]

/* It leans back. */
const motion: IconMotion = {
  back: swing(-8, "5.5px 10px"),
  seat: settle(0.2),
  base: settle(0.2),
}

function CarSeatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CarSeatIcon }
