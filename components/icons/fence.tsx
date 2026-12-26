import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M2.78 1.88C2.98 1.65 3.22 1.65 3.42 1.88L4.38 3.02C4.58 3.25 4.7 3.59 4.7 3.9L4.7 13.9C4.7 14.27 4.47 14.5 4.1 14.5L2.1 14.5C1.73 14.5 1.5 14.27 1.5 13.9L1.5 3.9C1.5 3.59 1.62 3.25 1.82 3.02Z", low: true, joined: true },
  { part: "two", as: "body", d: "M7.68 1.88C7.88 1.65 8.12 1.65 8.32 1.88L9.28 3.02C9.48 3.25 9.6 3.59 9.6 3.9L9.6 13.9C9.6 14.27 9.37 14.5 9 14.5L7 14.5C6.63 14.5 6.4 14.27 6.4 13.9L6.4 3.9C6.4 3.59 6.52 3.25 6.72 3.02Z", low: true, joined: true },
  { part: "three", as: "body", d: "M12.58 1.88C12.78 1.65 13.02 1.65 13.22 1.88L14.18 3.02C14.38 3.25 14.5 3.59 14.5 3.9L14.5 13.9C14.5 14.27 14.27 14.5 13.9 14.5L11.9 14.5C11.53 14.5 11.3 14.27 11.3 13.9L11.3 3.9C11.3 3.59 11.42 3.25 11.62 3.02Z", low: true, joined: true },
  { part: "rails", as: "line", d: "M4.75 7h1.75M9.5 7h1.75M4.75 11.25h1.75M9.5 11.25h1.75", stone: true },
]

/* The pickets hop one after the other. */
const motion: IconMotion = {
  rails: settle(0.2),
  one: nudge(0, -0.8),
  two: nudge(0, -0.8, { delay: 60 }),
  three: nudge(0, -0.8, { delay: 120 }),
}

function FenceIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FenceIcon }
