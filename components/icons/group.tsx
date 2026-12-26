import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "line", d: "M2.5 3.75v8.5M13.5 3.75v8.5M3.75 2.5h8.5M3.75 13.5h8.5" },
  { part: "corners", as: "body", d: "M1.95 1.25h1.1c.43 0 .7 .27 .7 .7v1.1c0 .43-.27 .7-.7 .7h-1.1c-.43 0-.7-.27-.7-.7v-1.1c0-.43 .27-.7 .7-.7Z", low: true, joined: true },
  { part: "corners", as: "body", d: "M12.95 1.25h1.1c.43 0 .7 .27 .7 .7v1.1c0 .43-.27 .7-.7 .7h-1.1c-.43 0-.7-.27-.7-.7v-1.1c0-.43 .27-.7 .7-.7Z", low: true, joined: true },
  { part: "corners", as: "body", d: "M1.95 12.25h1.1c.43 0 .7 .27 .7 .7v1.1c0 .43-.27 .7-.7 .7h-1.1c-.43 0-.7-.27-.7-.7v-1.1c0-.43 .27-.7 .7-.7Z", low: true, joined: true },
  { part: "corners", as: "body", d: "M12.95 12.25h1.1c.43 0 .7 .27 .7 .7v1.1c0 .43-.27 .7-.7 .7h-1.1c-.43 0-.7-.27-.7-.7v-1.1c0-.43 .27-.7 .7-.7Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M6.5 5.25h3c.78 0 1.25 .48 1.25 1.25v3c0 .78-.47 1.25-1.25 1.25h-3c-.77 0-1.25-.47-1.25-1.25v-3c0-.77 .48-1.25 1.25-1.25Z", stone: true },
]

/* They are put together. */
const motion: IconMotion = {
  frame: pop(0.95),
  corners: pop(0.95),
  mark: pop(1.1, "8px 8px", { delay: 60 }),
}

function GroupIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GroupIcon }
