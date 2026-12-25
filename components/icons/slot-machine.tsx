import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "machine", as: "body", d: "M3.5 2.5h6.5c1.24 0 2 .76 2 2v7c0 1.24-.76 2-2 2h-6.5c-1.24 0-2-.76-2-2v-7c0-1.24 .76-2 2-2Z", low: true },
  { part: "reels", as: "line", d: "M1.75 5.5h10M1.75 10.5h10M5 5.75v4.5M8.5 5.75v4.5", cut: true },
  { part: "lever", as: "line", d: "M12 9h.75c.65 0 1-.35 1-1V5.25" },
  { part: "knob", as: "body", d: "M15 4a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z", stone: true },
]

/* The lever is pulled. */
const motion: IconMotion = {
  machine: settle(0.3, { delay: 160 }),
  reels: settle(0.3, { delay: 160 }),
  lever: stretchY(0.6, "13px 9px"),
  knob: nudge(0, 1.2),
}

function SlotMachineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SlotMachineIcon }
