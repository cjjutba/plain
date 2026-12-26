import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "brain", as: "body", d: "M8 3C8 2.1 8.9 1.5 9.85 1.5C11 1.5 11.75 2.25 11.85 3.2C13.1 3.4 13.8 4.4 13.6 5.55C14.4 6.1 14.7 7 14.5 8C14.35 8.8 13.9 9.4 13.3 9.8C13.5 11.3 12.6 12.5 11.2 12.65C11 13.8 10.3 14.5 9.5 14.5C8.6 14.5 8 13.9 8 13C8 13.9 7.4 14.5 6.5 14.5C5.7 14.5 5 13.8 4.8 12.65C3.4 12.5 2.5 11.3 2.7 9.8C2.1 9.4 1.65 8.8 1.5 8C1.3 7 1.6 6.1 2.4 5.55C2.2 4.4 2.9 3.4 4.15 3.2C4.25 2.25 5 1.5 6.15 1.5C7.1 1.5 8 2.1 8 3Z", low: true, joined: true },
  { part: "fold", as: "line", d: "M8 3v10", cut: true },
  { part: "left", as: "line", d: "M5.5 5.25c0 1-.6 1.6-1.6 1.6M5.75 9.4c-.9 0-1.5.4-1.7 1.2", cut: true },
  { part: "right", as: "line", d: "M10.5 5.25c0 1 .6 1.6 1.6 1.6M10.25 9.4c.9 0 1.5.4 1.7 1.2", cut: true, stone: true },
]

/* The two halves think in turn. */
const motion: IconMotion = {
  brain: pop(1.05),
  fold: pop(1.05),
  left: pop(1.15, "4.8px 8px"),
  right: pop(1.15, "11.2px 8px", { delay: 90 }),
}

function BrainIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BrainIcon }
