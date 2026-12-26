import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tyre", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true, joined: true },
  { part: "rim", as: "body", d: "M11.5 8a3.5 3.5 0 1 1 -7 0a3.5 3.5 0 1 1 7 0Z", cut: true, stone: true },
  { part: "tread", as: "line", d: "M8 1.75v1M8 13.25v1M1.75 8h1M13.25 8h1M3.6 3.6l.7.7M11.7 11.7l.7.7M12.4 3.6l-.7.7M4.3 11.7l-.7.7", cut: true },
]

/* It rolls a little. */
const motion: IconMotion = {
  tyre: turn(45),
  rim: turn(45),
  tread: turn(45),
}

function TireIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TireIcon }
