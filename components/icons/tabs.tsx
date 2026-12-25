import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "window", as: "body", d: "M3.75 2h3c.75 0 1.15.3 1.4 1l.5 1.5h3.1c1.85 0 2.75.9 2.75 2.75v4c0 1.85-.9 2.75-2.75 2.75h-7.5C2.4 14 1.5 13.1 1.5 11.25v-7C1.5 2.75 2.25 2 3.75 2Z", low: true },
  { part: "tab", as: "line", d: "M10 2h2", stone: true },
  { part: "text", as: "line", d: "M4.5 8h7M4.5 10.75h4", cut: true },
]

/* Another tab opens. */
const motion: IconMotion = {
  window: settle(0.3),
  tab: nudge(0.8, 0),
  text: settle(0.2),
}

function TabsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TabsIcon }
