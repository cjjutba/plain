import { Icon, beat, blink, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M7 1.5h2c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-2c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "power", as: "dot", d: "M9.1 4.6a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", cut: true, stone: true },
  { part: "keys", as: "line", d: "M6.75 8h.1M9.15 8h.1M6.75 10.25h.1M9.15 10.25h.1M6.75 12.35h.1M9.15 12.35h.1", cut: true },
]

/* A button is pressed. */
const motion: IconMotion = {
  case: settle(0.3),
  power: beat("8px 4.6px"),
  keys: blink("8px 10px"),
}

function RemoteControlIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RemoteControlIcon }
