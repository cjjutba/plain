import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M9 7.75C9.2 4.6 10.75 2.25 13 2.25c1.1 0 1.6.75 1.6 1.9 0 2.45-1.9 3.6-5.6 3.6Z", low: true },
  { part: "top", as: "body", d: "M7 7.75C6.8 4.6 5.25 2.25 3 2.25c-1.1 0-1.6.75-1.6 1.9 0 2.45 1.9 3.6 5.6 3.6Z", low: true },
  { part: "low", as: "body", d: "M9 9c3 0 4.25.85 4.25 2.5 0 1.35-.85 2.25-1.95 2.25C9.85 13.75 9 12.1 9 9Z", stone: true },
  { part: "low", as: "body", d: "M7 9c-3 0-4.25.85-4.25 2.5 0 1.35.85 2.25 1.95 2.25C6.15 13.75 7 12.1 7 9Z", stone: true },
  { part: "body", as: "line", d: "M8 6v6.5M8 6c0-1.5-.35-2.6-1.25-3.5M8 6c0-1.5.35-2.6 1.25-3.5" },
]

/* It beats its wings. */
const motion: IconMotion = {
  top: stretch(0.6),
  low: stretch(0.6, "8px 8px", { delay: 30 }),
  body: settle(0.3),
}

function ButterflyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ButterflyIcon }
