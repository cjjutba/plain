import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "post", as: "line", d: "M8 1.25V2.5M8 7v1.5M8 12.5v2.25" },
  { part: "up", as: "body", d: "M2.5 3.7C2.5 2.96 2.96 2.5 3.7 2.5L10.95 2.5C11.45 2.5 11.98 2.7 12.36 3.02L14.02 4.43C14.26 4.63 14.26 4.87 14.02 5.07L12.36 6.48C11.98 6.8 11.45 7 10.95 7L3.7 7C2.96 7 2.5 6.54 2.5 5.8Z", low: true, joined: true },
  { part: "down", as: "body", d: "M13.5 9.7C13.5 8.96 13.04 8.5 12.3 8.5L5.05 8.5C4.55 8.5 4.01 8.69 3.63 9.01L2.19 10.18C1.95 10.38 1.95 10.62 2.19 10.82L3.63 11.99C4.01 12.31 4.55 12.5 5.05 12.5L12.3 12.5C13.04 12.5 13.5 12.04 13.5 11.3Z", joined: true, stone: true },
]

/* The two signs swing on the post. */
const motion: IconMotion = {
  up: swing(-5, "8px 4.75px"),
  down: swing(5, "8px 10.5px", { delay: 90 }),
}

function SignpostIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SignpostIcon }
