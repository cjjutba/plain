import { Icon, blink, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mane", as: "body", d: "M13.40 8.00A1.75 1.75 0 0 1 12.37 11.17A1.75 1.75 0 0 1 9.67 13.14A1.75 1.75 0 0 1 6.33 13.14A1.75 1.75 0 0 1 3.63 11.17A1.75 1.75 0 0 1 2.60 8.00A1.75 1.75 0 0 1 3.63 4.83A1.75 1.75 0 0 1 6.33 2.86A1.75 1.75 0 0 1 9.67 2.86A1.75 1.75 0 0 1 12.37 4.83A1.75 1.75 0 0 1 13.40 8.00Z", low: true },
  { part: "face", as: "body", d: "M11.75 8a3.75 3.75 0 1 1 -7.5 0a3.75 3.75 0 1 1 7.5 0Z", cut: true, lined: true },
  { part: "eyes", as: "line", d: "M6.5 7.25h.1M9.4 7.25h.1", cut: true },
  { part: "mouth", as: "line", d: "M7 9.3c.65.5 1.35.5 2 0", cut: true, stone: true },
]

/* It shakes its mane. */
const motion: IconMotion = {
  mane: turn(36),
  face: settle(0.2),
  eyes: [settle(0.2), blink("8px 7.25px")],
  mouth: settle(0.2),
}

function LionIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LionIcon }
