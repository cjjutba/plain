import { Icon, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M8 7.75C8.4 4.6 10.4 2.25 13 2.25c1.1 0 1.6.75 1.6 1.9 0 2.45-2 3.6-6.6 3.6Z", low: true },
  { part: "top", as: "body", d: "M8 7.75C7.6 4.6 5.6 2.25 3 2.25c-1.1 0-1.6.75-1.6 1.9 0 2.45 2 3.6 6.6 3.6Z", low: true },
  { part: "low", as: "body", d: "M8 9c3.4 0 5.25.85 5.25 2.5 0 1.35-.85 2.25-1.95 2.25C9.6 13.75 8.3 12.1 8 9Z", stone: true },
  { part: "low", as: "body", d: "M8 9c-3.4 0-5.25.85-5.25 2.5 0 1.35.85 2.25 1.95 2.25C6.4 13.75 7.7 12.1 8 9Z", stone: true },
  { part: "body", as: "line", d: "M8 6v6.5M8 6c0-1.5-.35-2.6-1.25-3.5M8 6c0-1.5.35-2.6 1.25-3.5", joined: true },
]

/* It beats its wings. */
const motion: IconMotion = {
  top: stretch(0.6),
  low: stretch(0.6, "8px 8px", { delay: 40 }),
}

function ButterflyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ButterflyIcon }
