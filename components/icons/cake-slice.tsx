import { Icon, hop, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M2 7.5C2.9 6.4 8.6 4 11 3.6 12.9 3.3 14 5 14 7.5Z" },
  { part: "slice", as: "body", d: "M2 7.5h12v4.25c0 1.5-.75 2.25-2.25 2.25H3.25C2.4 14 2 13.6 2 12.75Z", low: true, joined: true },
  { part: "cream", as: "line", d: "M2.25 10.75h11.5", cut: true, stone: true },
  { part: "cherry", as: "body", d: "M8.9 2.9a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", over: true },
]

/* The slice slides out. */
const motion: IconMotion = {
  top: nudge(-1.1, 0),
  slice: nudge(-1.1, 0),
  cream: nudge(-1.1, 0),
  cherry: hop(0.9, "7.5px 4px", { delay: 60 }),
}

function CakeSliceIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CakeSliceIcon }
