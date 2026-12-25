import { Icon, beat, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M5.75 1.5h4.5c1.4 0 2.25 .86 2.25 2.25v8.5c0 1.4-.85 2.25-2.25 2.25h-4.5c-1.39 0-2.25-.85-2.25-2.25v-8.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "slots", as: "line", d: "M6.25 4.25h3.5M6.25 6.5h3.5", cut: true },
  { part: "button", as: "dot", d: "M9.1 11a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", cut: true, stone: true },
]

/* It starts up. */
const motion: IconMotion = {
  case: settle(0.2),
  slots: stretch(0.6, "8px 5.4px"),
  button: beat("8px 11px"),
}

function ComputerTowerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ComputerTowerIcon }
