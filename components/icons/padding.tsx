import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 1.5h7.5c1.71 0 2.75 1.05 2.75 2.75v7.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-7.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "mark", as: "body", d: "M6.25 5h3.5c.78 0 1.25 .48 1.25 1.25v3.5c0 .78-.47 1.25-1.25 1.25h-3.5c-.77 0-1.25-.47-1.25-1.25v-3.5c0-.77 .48-1.25 1.25-1.25Z", cut: true, stone: true },
]

/* The space inside grows. */
const motion: IconMotion = {
  frame: settle(0.1),
  mark: pop(0.85),
}

function PaddingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PaddingIcon }
