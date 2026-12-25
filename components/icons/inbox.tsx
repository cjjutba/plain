import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tray", as: "body", d: "M5.25 2.25h5.5c2.1 0 3.5 1.4 3.5 3.5v3.5c0 2.99-1.76 4.75-4.75 4.75h-3c-2.99 0-4.75-1.76-4.75-4.75v-3.5c0-2.1 1.4-3.5 3.5-3.5Z" },
  { part: "slot", as: "line", d: "M2.2 8.6h1.6c.65 0 1.1.25 1.45.8.65 1.05 1.55 1.55 2.75 1.55s2.1-.5 2.75-1.55c.35-.55.8-.8 1.45-.8h1.6", cut: true },
  { part: "mail", as: "dot", d: "M6.56 5.9a1.44 1.44 0 1 0 2.88 0a1.44 1.44 0 1 0 -2.87 0Z", cut: true, stone: true },
]

/* What came in lifts and drops into the tray, which gives under it. */
const motion: IconMotion = {
  mail: hop(1.6, "8px 7.1px"),
  tray: settle(0.6, { delay: 260 }),
  slot: settle(0.6, { delay: 260 }),
}

function InboxIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { InboxIcon }
