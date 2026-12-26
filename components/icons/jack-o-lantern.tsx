import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stem", as: "line", d: "M8 4c0-1.25.5-2 1.5-2.5", stone: true },
  { part: "pumpkin", as: "body", d: "M8 4c.7-.5 1.4-.6 2.25-.6 2.75 0 4.5 2.1 4.5 5.1s-1.75 5.25-4.5 5.25c-.85 0-1.55-.15-2.25-.5-.7.35-1.4.5-2.25.5-2.75 0-4.5-2.25-4.5-5.25s1.75-5.1 4.5-5.1C6.6 3.4 7.3 3.5 8 4Z", low: true, joined: true },
  { part: "eyes", as: "line", d: "M5 7.25l.75-1 .75 1ZM9.5 7.25l.75-1 .75 1Z", cut: true },
  { part: "mouth", as: "line", d: "M4.5 9.75l1.4 1.1L7.25 9.9l1.4 1 1.35-1 1.5-.15", cut: true, stone: true },
]

/* It glows and grins. */
const motion: IconMotion = {
  stem: settle(0.2),
  pumpkin: settle(0.4),
  eyes: settle(0.4),
  mouth: stretch(1.12, "8px 10px"),
}

function JackOLanternIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { JackOLanternIcon }
