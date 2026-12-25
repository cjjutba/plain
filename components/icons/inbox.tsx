import { Icon, settle, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tray", as: "body", d: "M5.25 2.25h5.5c2.1 0 3.5 1.4 3.5 3.5v3.5c0 2.99-1.76 4.75-4.75 4.75h-3c-2.99 0-4.75-1.76-4.75-4.75v-3.5c0-2.1 1.4-3.5 3.5-3.5Z" },
  { part: "slot", as: "line", d: "M1.75 8.4h2.05c.65 0 1.1.25 1.45.8.65 1.05 1.55 1.55 2.75 1.55s2.1-.5 2.75-1.55c.35-.55.8-.8 1.45-.8h2.05", cut: true, stone: true },
]

/* Something lands in the tray: it dips under the weight and springs back. */
const motion: IconMotion = {
  tray: settle(0.6),
  slot: shift(0, 1.1, { delay: 40 }),
}

function InboxIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { InboxIcon }
