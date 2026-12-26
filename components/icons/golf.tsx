import { Icon, settle, sway, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pole", as: "line", d: "M6.5 11.5v-10" },
  { part: "flag", as: "body", d: "M6.5 1.75l5.9 2.4c.7.3.7.95 0 1.25L6.5 7.75Z", joined: true, stone: true },
  { part: "green", as: "line", d: "M9.5 9.9c2.95.2 5 .95 5 1.95 0 1.25-2.95 2.15-6.5 2.15s-6.5-.9-6.5-2.15c0-.9 1.1-1.55 2.75-1.8" },
]

/* The flag flutters over the hole. */
const standing = settle(0.2)
const motion: IconMotion = {
  pole: standing,
  flag: [standing, sway({ scaleX: -0.16 }, "6.5px 4.75px")],
  green: standing,
}

function GolfIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GolfIcon }
