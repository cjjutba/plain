import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "racket", as: "body", d: "M12.99 3.01c1.76 1.76 1.6 4.17-.17 5.94S8.44 10.82 6.81 9.19S5.29 4.94 7.05 3.18S11.23 1.24 12.99 3.01Z", low: true, joined: true },
  { part: "strings", as: "line", d: "M11.7 2.4l-5.5 5.5M13.6 4.3l-5.5 5.5M8.07 2.5l5.43 5.43M6.27 4.3l5.43 5.43", cut: true },
  { part: "handle", as: "line", d: "M6.71 9.29l-4.07 4.07" },
  { part: "ball", as: "body", d: "M4.75 3.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", stone: true },
]

/* The racket hits the ball. */
const hitting = swing(-4, "3px 13px")
const motion: IconMotion = {
  racket: hitting,
  strings: hitting,
  handle: hitting,
  ball: nudge(-0.9, -0.9, { delay: 90 }),
}

function TennisIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TennisIcon }
