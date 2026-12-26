import { Icon, stretch, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bottle", as: "body", d: "M8 4.5L9.75 4.5C11.2 5.3 12 6.5 12 8.25L12 12C12 13.6 11.1 14.5 9.5 14.5L8 14.5L6.5 14.5C4.9 14.5 4 13.6 4 12L4 8.25C4 6.5 4.8 5.3 6.25 4.5L8 4.5Z", low: true, joined: true },
  { part: "label", as: "line", d: "M4.25 8.25h7.5M4.25 11.5h7.5", cut: true },
  { part: "tip", as: "body", d: "M7.35 1.5h1.3c.25 0 .4.1.45.35L9.75 4.5h-3.5L6.9 1.85c.05-.25.2-.35.45-.35Z", joined: true, stone: true },
]

/* A good squeeze. */
const squeezing = stretch(0.88)
const motion: IconMotion = {
  tip: stretchY(1.2, "8px 4.5px", { delay: 60 }),
  bottle: squeezing,
  label: squeezing,
}

function SauceBottleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SauceBottleIcon }
