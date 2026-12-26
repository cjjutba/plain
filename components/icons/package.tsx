import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M8 1.5C8.4 1.5 8.8 1.6 9.2 1.8L12.3 3.4C13.1 3.8 13.5 4.4 13.5 5.3L13.5 10.7C13.5 11.6 13.1 12.2 12.3 12.6L9.2 14.2C8.8 14.4 8.4 14.5 8 14.5C7.6 14.5 7.2 14.4 6.8 14.2L3.7 12.6C2.9 12.2 2.5 11.6 2.5 10.7L2.5 5.3C2.5 4.4 2.9 3.8 3.7 3.4L6.8 1.8C7.2 1.6 7.6 1.5 8 1.5Z", low: true, joined: true },
  { part: "box", as: "line", d: "M8 7v7.4", cut: true, through: true },
  { part: "seam", as: "line", d: "M2.9 4.35L8 7l5.1-2.65", lined: true, joined: true },
  { part: "seam", as: "body", d: "M8 1.5C8.4 1.5 8.8 1.6 9.2 1.8L12.3 3.4C12.7 3.6 12.95 3.85 13.1 4.3L8 6.75L2.9 4.3C3.05 3.85 3.3 3.6 3.7 3.4L6.8 1.8C7.2 1.6 7.6 1.5 8 1.5Z", over: true, filled: true },
  { part: "tape", as: "line", d: "M5.4 3.05l5 2.65v2", cut: true, joined: true, stone: true },
]

/* The parcel is set down with a bump. */
const motion: IconMotion = {
  box: hop(1, "8px 14.5px"),
  seam: hop(1, "8px 14.5px"),
  tape: hop(1, "8px 14.5px"),
}

function PackageIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PackageIcon }
