import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M5.25 2.5h5.5c1.71 0 2.75 1.05 2.75 2.75v6.5c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-6.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "board", as: "line", d: "M5.5 7.5h5M5.5 10.5h3", cut: true },
  { part: "clip", as: "body", d: "M6.5 1.5h3c.62 0 1 .38 1 1v.5c0 .62-.38 1-1 1h-3c-.62 0-1-.38-1-1v-.5c0-.62 .38-1 1-1Z", over: true, stone: true },
]

/* The clip lifts, bites down again and the board takes the knock. */
const motion: IconMotion = {
  clip: hop(1.2, "8px 4.5px"),
  board: settle(0.5, { delay: 260 }),
}

function ClipboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClipboardIcon }
