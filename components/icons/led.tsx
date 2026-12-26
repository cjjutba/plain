import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "legs", as: "line", d: "M6.25 11v3.5M9.75 11v2.25" },
  { part: "bulb", as: "body", d: "M8 3.5C10 3.5 11.5 5 11.5 7L11.5 10.25C11.5 10.75 11.25 11 10.75 11L8 11L5.25 11C4.75 11 4.5 10.75 4.5 10.25L4.5 7C4.5 5 6 3.5 8 3.5Z", low: true, joined: true },
  { part: "rays", as: "line", d: "M8 .9v.6M3.2 2.9l.45.45M12.8 2.9l-.45.45", stone: true },
  { part: "shine", as: "line", d: "M6.75 7c0-.7.4-1.15 1.1-1.25", cut: true },
]

/* It lights up. */
const motion: IconMotion = {
  legs: settle(0.1),
  bulb: settle(0.1),
  rays: pop(1.12, "8px 7px"),
  shine: pop(0.6, "7.3px 6.4px"),
}

function LedIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LedIcon }
