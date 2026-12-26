import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "string", as: "line", d: "M7.5 6.5V3.85", stone: true },
  { part: "tag", as: "body", d: "M6.6 1.25h1.8c.37 0 .6 .23 .6 .6v1.3c0 .37-.23 .6-.6 .6h-1.8c-.37 0-.6-.23-.6-.6v-1.3c0-.37 .23-.6 .6-.6Z", joined: true, stone: true },
  { part: "cup", as: "body", d: "M2 6.5h9.75v3.75c0 2.5-1.25 3.75-3.75 3.75H5.75C3.25 14 2 12.75 2 10.25Z", low: true, joined: true },
  { part: "handle", as: "line", d: "M11.75 8h.5a2.1 2.1 0 0 1 0 4.2H11.4" },
]

/* The tea bag is dipped. */
const resting = settle(0.3)
const motion: IconMotion = {
  string: [resting, stretchY(0.68, "7.5px 6.5px")],
  tag: [resting, nudge(0, 0.88)],
  cup: resting,
  handle: resting,
}

function TeaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TeaIcon }
