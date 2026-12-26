import { Icon, act, sway, swing, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "loop", as: "line", d: "M3.57 10.33A6.5 5.1 0 1 1 7.1 11.65" },
  { part: "end", as: "line", d: "M5.25 13.12C5.2 13.8 4.65 14.25 3.75 14.5" },
  { part: "knot", as: "body", d: "M6.75 11.22a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", joined: true, stone: true },
]

/* The rope is thrown: the loop winds up, swings out wide on its knot and dies down, and the loose end whips after it. Both turn about the middle of the knot, so they never leave its edge. */
const hand = act({ x: 0.5, y: -0.6 })
const throwing = swing(11, "5.25px 11.22px")
const motion: IconMotion = {
  loop: [hand, throwing, sway({ scaleX: 0.05, scaleY: -0.04 }, "5.25px 11.22px", { delay: 40 })],
  end: [hand, trail(throwing, 26, "5.25px 11.22px", 90)],
  knot: hand,
}

function LassoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LassoIcon }
