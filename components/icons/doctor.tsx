import { Icon, beat, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M10.75 4.25a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z" },
  { part: "body", as: "body", d: "M8 9C11.5 9 13.5 10.7 13.5 13C13.5 14 13 14.5 12 14.5L8 14.5L4 14.5C3 14.5 2.5 14 2.5 13C2.5 10.7 4.5 9 8 9Z", low: true },
  { part: "mark", as: "line", d: "M8 10.5v2.5M6.75 11.75h2.5", cut: true, stone: true },
]

/* Someone who helps. */
const motion: IconMotion = {
  head: hop(0.9, "8px 7px"),
  body: settle(0.5, { delay: 80 }),
  mark: beat("8px 11.75px"),
}

function DoctorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DoctorIcon }
