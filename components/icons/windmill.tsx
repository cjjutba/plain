import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tower", as: "body", d: "M8 9L9.1 9L10.75 14.5L8 14.5L5.25 14.5L6.9 9L8 9Z", low: true, joined: true },
  { part: "door", as: "line", d: "M8 12.25v2", cut: true },
  { part: "sails", as: "line", d: "M8 6.5L3.25 1.75M8 6.5l4.75-4.75M8 6.5l-4.75 4.75M8 6.5l4.75 4.75", stone: true },
]

/* The sails turn. */
const motion: IconMotion = {
  tower: settle(0.1),
  door: settle(0.1),
  sails: turn(90, "8px 6.5px"),
}

function WindmillIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WindmillIcon }
