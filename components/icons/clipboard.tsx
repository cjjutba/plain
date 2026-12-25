import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M5.4 2.9h5.2c1.74 0 2.9 1.16 2.9 2.9v3.85c0 2.9-1.7 4.6-4.6 4.6h-1.8c-2.9 0-4.6-1.7-4.6-4.6v-3.85c0-1.74 1.16-2.9 2.9-2.9Z" },
  { part: "board", as: "line", d: "M6 10h4", cut: true },
  { part: "clip", as: "body", d: "M6.8 1.5h2.4c.84 0 1.4 .56 1.4 1.4v.2c0 .88-.52 1.4-1.4 1.4h-2.4c-.88 0-1.4-.52-1.4-1.4v-.2c0-.84 .56-1.4 1.4-1.4Z", over: true, stone: true },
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
