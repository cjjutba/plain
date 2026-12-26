import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pump", as: "body", d: "M4.5 1.5h3c1.4 0 2.25 .86 2.25 2.25v10.75h-7.5v-10.75c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "bolt", as: "line", d: "M6.5 4.75L4.9 8h2.3l-1.6 3.25", cut: true, stone: true },
  { part: "base", as: "line", d: "M1.25 14.5h9.5" },
  { part: "hose", as: "line", d: "M9.75 8.5h.5c.65 0 1 .35 1 1v1.75a1.4 1.4 0 0 0 2.8 0V7.5M12.65 7.25h2.8M13.1 7V5.25M15 7V5.25" },
]

/* The bolt lights up as it charges. */
const motion: IconMotion = {
  pump: settle(0.3),
  bolt: pop(1.25, "6px 8px"),
  base: settle(0.2),
  hose: nudge(0, -0.6),
}

function EvChargerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EvChargerIcon }
