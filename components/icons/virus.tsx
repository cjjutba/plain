import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "spikes", as: "line", d: "M12 8L14.25 8M10.83 10.83L12.42 12.42M8 12L8 14.25M5.17 10.83L3.58 12.42M4 8L1.75 8M5.17 5.17L3.58 3.58M8 4L8 1.75M10.83 5.17L12.42 3.58" },
  { part: "virus", as: "body", d: "M12 8a4 4 0 1 1 -8 0a4 4 0 1 1 8 0Z", joined: true },
  { part: "spots", as: "line", d: "M6.6 7.1h.1M9.4 6.9h.1M8.2 9.5h.1", cut: true, stone: true },
]

/* It turns slowly, spikes and all. */
const motion: IconMotion = {
  spikes: turn(360, "8px 8px", { duration: 900 }),
  virus: pop(0.94),
  spots: turn(360, "8px 8px", { duration: 900 }),
}

function VirusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VirusIcon }
