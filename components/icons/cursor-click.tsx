import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cursor", as: "body", d: "M5.49 5.81C5.25 5.05 5.56 4.76 6.3 5.05L13.59 7.85C14.14 8.07 14.16 8.36 13.63 8.63L10.8 10.11C10.52 10.25 10.25 10.52 10.11 10.8L8.63 13.63C8.36 14.16 8.09 14.13 7.91 13.57Z" },
  { part: "rays", as: "line", d: "M6.25 1.5v1.75M1.5 6.25h1.75M2.75 2.75L4 4", stone: true },
]

/* The pointer clicks, and the lines jump out. */
const motion: IconMotion = {
  cursor: nudge(-1.1, -1.1),
  rays: nudge(-0.8, -0.8, { delay: 90 }),
}

function CursorClickIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CursorClickIcon }
