import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shield", as: "body", d: "M8 1.5C8.3 1.5 8.6 1.55 8.9 1.65L12.1 2.85C13 3.2 13.5 3.85 13.5 4.8L13.5 7.5C13.5 10.8 11.8 13 8.9 14.3C8.6 14.45 8.3 14.5 8 14.5C7.7 14.5 7.4 14.45 7.1 14.3C4.2 13 2.5 10.8 2.5 7.5L2.5 4.8C2.5 3.85 3 3.2 3.9 2.85L7.1 1.65C7.4 1.55 7.7 1.5 8 1.5Z", low: true },
  { part: "shackle", as: "line", d: "M6.75 7.25V6.4a1.25 1.25 0 0 1 2.5 0v.85", cut: true },
  { part: "mark", as: "body", d: "M6.65 7.25h2.7c.56 0 .9 .34 .9 .9v1.45c0 .56-.34 .9-.9 .9h-2.7c-.56 0-.9-.34-.9-.9v-1.45c0-.56 .34-.9 .9-.9Z", cut: true, joined: true, stone: true },
]

/* The lock clicks shut. */
const settling = settle(0.4)
const motion: IconMotion = {
  shield: settling,
  shackle: [settling, stretchY(0.72, "8px 7.25px")],
  mark: settling,
}

function ShieldLockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShieldLockIcon }
