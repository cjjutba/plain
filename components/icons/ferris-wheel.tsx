import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "legs", as: "line", d: "M8 6.75L5 14.5M8 6.75l3 7.75M3.5 14.5h9" },
  { part: "wheel", as: "line", d: "M10.39 10.86A4.75 4.75 0 0 1 5.61 10.86M3.89 9.14A4.75 4.75 0 0 1 3.89 4.36M5.61 2.64A4.75 4.75 0 0 1 10.39 2.64M12.11 4.36A4.75 4.75 0 0 1 12.11 9.14" },
  { part: "cabins", as: "body", d: "M12.46 3.39a1.1 1.1 0 1 1-2.2 0a1.1 1.1 0 1 1 2.2 0Z", joined: true, stone: true },
  { part: "cabins", as: "body", d: "M5.74 3.39a1.1 1.1 0 1 1-2.2 0a1.1 1.1 0 1 1 2.2 0Z", joined: true, stone: true },
  { part: "cabins", as: "body", d: "M5.74 10.11a1.1 1.1 0 1 1-2.2 0a1.1 1.1 0 1 1 2.2 0Z", joined: true, stone: true },
  { part: "cabins", as: "body", d: "M12.46 10.11a1.1 1.1 0 1 1-2.2 0a1.1 1.1 0 1 1 2.2 0Z", joined: true, stone: true },
]

/* The wheel turns. */
const motion: IconMotion = {
  wheel: turn(90, "8px 6.75px"),
  cabins: turn(90, "8px 6.75px"),
}

function FerrisWheelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FerrisWheelIcon }
