import { Icon, act, hop, sway, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M4.75 1.5c-.75.9.75 1.6 0 2.75", stone: true },
  { part: "two", as: "line", d: "M8.75 1.5c-.75.9.75 1.6 0 2.75", stone: true },
  { part: "cup", as: "line", d: "M11.9 7.75H12.5a2 2 0 0 1 0 4H11.76", low: true },
  { part: "cup", as: "body", d: "M2 6.5h9.5v4c0 2.35-1.15 3.5-3.5 3.5H5.5C3.15 14 2 12.85 2 10.5Z", low: true, joined: true },
]

/* The cup is lifted and set down with its weight. The steam is light: it stretches up, bends one curl after the other, and rests last. */
const motion: IconMotion = {
  cup: hop(0.7, "7px 14px"),
  one: [act({ y: -0.5, scaleY: 0.18 }, "4.75px 4.25px", { delay: 60 }), sway({ rotate: 9 }, "4.75px 4.25px", { delay: 60 })],
  two: [act({ y: -0.5, scaleY: 0.18 }, "8.75px 4.25px", { delay: 140 }), sway({ rotate: 9 }, "8.75px 4.25px", { delay: 140 })],
}

function CoffeeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CoffeeIcon }
