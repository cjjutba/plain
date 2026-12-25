import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "line", d: "M1.5 5.75v-.5C1.5 3.4 2.4 2.5 4.25 2.5h7.5c1.85 0 2.75.9 2.75 2.75v5.5c0 1.85-.9 2.75-2.75 2.75H9.5" },
  { part: "near", as: "line", d: "M1.5 11a2.5 2.5 0 0 1 2.5 2.5", stone: true },
  { part: "far", as: "line", d: "M1.5 8a5.5 5.5 0 0 1 5.5 5.5", stone: true },
]

/* The waves spread into the screen. */
const motion: IconMotion = {
  screen: settle(0.25),
  near: pop(1.2, "1.5px 13.5px"),
  far: pop(1.12, "1.5px 13.5px", { delay: 80 }),
}

function CastIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CastIcon }
