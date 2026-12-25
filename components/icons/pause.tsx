import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M4.35 2.25h.55c.96 0 1.6 .64 1.6 1.6v8.1c0 1.13-.67 1.8-1.8 1.8h-.15c-1.13 0-1.8-.67-1.8-1.8v-8.1c0-.96 .64-1.6 1.6-1.6Z" },
  { part: "right", as: "body", d: "M11.1 2.25h.55c.96 0 1.6 .64 1.6 1.6v8.1c0 1.13-.67 1.8-1.8 1.8h-.15c-1.13 0-1.8-.67-1.8-1.8v-8.1c0-.96 .64-1.6 1.6-1.6Z", stone: true },
]

/* The bars press down in turn and spring back up. */
const motion: IconMotion = {
  left: stretchY(0.8, "4.6px 13.75px"),
  right: stretchY(0.8, "11.4px 13.75px", { delay: 70 }),
}

function PauseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PauseIcon }
