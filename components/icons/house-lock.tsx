import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M8 1.75C8.7 1.75 9.2 2 9.75 2.45L13.1 5.3C13.75 5.85 14 6.4 14 7.2L14 11.5C14 13.35 13.1 14.25 11.25 14.25L8 14.25L4.75 14.25C2.9 14.25 2 13.35 2 11.5L2 7.2C2 6.4 2.25 5.85 2.9 5.3L6.25 2.45C6.8 2 7.3 1.75 8 1.75Z", low: true },
  { part: "shackle", as: "line", d: "M6.75 8.25v-.9a1.25 1.25 0 0 1 2.5 0v.9", cut: true },
  { part: "lock", as: "body", d: "M6.65 8.25h2.7c.56 0 .9 .34 .9 .9v1.45c0 .56-.34 .9-.9 .9h-2.7c-.56 0-.9-.34-.9-.9v-1.45c0-.56 .34-.9 .9-.9Z", cut: true, joined: true, stone: true },
]

/* The lock clicks shut. */
const settling = settle(0.4)
const motion: IconMotion = {
  house: settling,
  shackle: [settling, stretchY(0.72, "8px 8.25px")],
  lock: settling,
}

function HouseLockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HouseLockIcon }
