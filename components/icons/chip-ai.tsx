import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pins", as: "line", d: "M5.5 1.25v2M10.5 1.25v2M5.5 12.75v2M10.5 12.75v2M1.25 5.5h2M1.25 10.5h2M12.75 5.5h2M12.75 10.5h2" },
  { part: "chip", as: "body", d: "M5.25 3.25h5.5c1.24 0 2 .76 2 2v5.5c0 1.24-.76 2-2 2h-5.5c-1.24 0-2-.76-2-2v-5.5c0-1.24 .76-2 2-2Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M8 5C8.48 7.09 8.91 7.52 11 8C8.91 8.48 8.48 8.91 8 11C7.52 8.91 7.09 8.48 5 8C7.09 7.52 7.52 7.09 8 5Z", cut: true, stone: true },
]

/* It starts to think. */
const motion: IconMotion = {
  pins: settle(0.1),
  chip: settle(0.2),
  mark: turn(90),
}

function ChipAiIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChipAiIcon }
