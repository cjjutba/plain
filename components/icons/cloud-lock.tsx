import { Icon, drift, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "body", d: "M4.75 13C2.85 13 1.5 11.7 1.5 9.95c0-1.55 1-2.7 2.5-3C4.4 4.6 6.1 3 8.4 3c2.35 0 4.05 1.6 4.3 3.9 1.1.35 1.8 1.4 1.8 2.75 0 2-1.35 3.35-3.35 3.35Z", low: true },
  { part: "shackle", as: "line", d: "M6.9 8v-.75a1.35 1.35 0 0 1 2.7 0V8", cut: true },
  { part: "mark", as: "body", d: "M6.9 8h2.7c.56 0 .9 .34 .9 .9v1.3c0 .56-.34 .9-.9 .9h-2.7c-.56 0-.9-.34-.9-.9v-1.3c0-.56 .34-.9 .9-.9Z", cut: true, joined: true, stone: true },
]

/* The lock clicks shut. */
const floating = drift(0.7)
const motion: IconMotion = {
  cloud: floating,
  shackle: [floating, stretchY(0.72, "8.25px 8px")],
  mark: floating,
}

function CloudLockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloudLockIcon }
