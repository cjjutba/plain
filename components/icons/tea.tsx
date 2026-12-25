import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "string", as: "line", d: "M7.5 6.5V2.75", stone: true },
  { part: "tag", as: "body", d: "M6.6 1.25h1.8c.37 0 .6 .23 .6 .6v1.3c0 .37-.23 .6-.6 .6h-1.8c-.37 0-.6-.23-.6-.6v-1.3c0-.37 .23-.6 .6-.6Z", stone: true },
  { part: "cup", as: "body", d: "M2 6.5h9.75v3.75c0 2.5-1.25 3.75-3.75 3.75H5.75C3.25 14 2 12.75 2 10.25Z", low: true },
  { part: "handle", as: "line", d: "M11.75 8h.5a2.1 2.1 0 0 1 0 4.2H11.4" },
]

/* The tea bag is dipped. */
const motion: IconMotion = {
  string: nudge(0, -0.8),
  tag: nudge(0, -0.8),
  cup: settle(0.3),
  handle: settle(0.3),
}

function TeaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TeaIcon }
