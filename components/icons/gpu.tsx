import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bracket", as: "line", d: "M1.5 2.5v11" },
  { part: "card", as: "body", d: "M4.5 3.5h8.5c.93 0 1.5 .57 1.5 1.5v5c0 .93-.57 1.5-1.5 1.5h-8.5c-.93 0-1.5-.57-1.5-1.5v-5c0-.93 .57-1.5 1.5-1.5Z", low: true, joined: true },
  { part: "fan", as: "line", d: "M12 7.5a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", cut: true, joined: true },
  { part: "blades", as: "line", d: "M9.75 5.5v4M7.75 7.5h4", cut: true, stone: true },
  { part: "vents", as: "line", d: "M5.25 6v3", cut: true },
  { part: "pins", as: "line", d: "M5.5 11.5v1.75M8 11.5v1.75" },
]

/* The fan spins. */
const motion: IconMotion = {
  bracket: settle(0.1),
  card: settle(0.2),
  fan: settle(0.1),
  blades: turn(180, "9.75px 7.5px"),
  vents: settle(0.1),
  pins: settle(0.1),
}

function GpuIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GpuIcon }
