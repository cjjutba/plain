import { Icon, blink, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M8 2.75C9.7 2.75 10.75 2.4 12 1.5C12.9 1.1 13.25 1.6 13.25 2.4L13.25 8.75C13.25 12.4 11.2 14.5 8 14.5C4.8 14.5 2.75 12.4 2.75 8.75L2.75 2.4C2.75 1.6 3.1 1.1 4 1.5C5.25 2.4 6.3 2.75 8 2.75Z", low: true },
  { part: "eyes", as: "body", d: "M7.5 6.4a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", cut: true, lined: true },
  { part: "eyes", as: "body", d: "M12 6.4a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", cut: true, lined: true },
  { part: "eyes", as: "line", d: "M5.75 6.4h.1M10.2 6.4h.1", cut: true },
  { part: "beak", as: "line", d: "M7.4 8.6l.6.75.6-.75", cut: true, stone: true },
  { part: "belly", as: "line", d: "M6.25 11.75h.75M9 11.75h.75", cut: true },
]

/* It turns its head. */
const motion: IconMotion = {
  body: settle(0.3),
  eyes: [settle(0.3), blink("8px 6.4px")],
  beak: settle(0.3),
  belly: settle(0.3),
}

function OwlIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OwlIcon }
