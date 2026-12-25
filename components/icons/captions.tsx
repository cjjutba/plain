import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "left", as: "line", d: "M6.9 6.9a1.6 1.6 0 1 0 0 2.2", cut: true },
  { part: "right", as: "line", d: "M11.9 6.9a1.6 1.6 0 1 0 0 2.2", cut: true, stone: true },
]

/* The words are typed out. */
const motion: IconMotion = {
  screen: settle(0.3),
  left: pop(1.15, "5.75px 8px"),
  right: pop(1.15, "10.5px 8px", { delay: 80 }),
}

function CaptionsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CaptionsIcon }
