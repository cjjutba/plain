import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cord", as: "line", d: "M8 1.25v3" },
  { part: "shade", as: "body", d: "M2.25 10.25C2.25 6.75 4.6 4.25 8 4.25s5.75 2.5 5.75 6Z", low: true, joined: true },
  { part: "bulb", as: "line", d: "M6 10.5a2 2 0 0 0 4 0" },
  { part: "rays", as: "line", d: "M8 14v.75M4.5 13l-.6.6M11.5 13l.6.6", stone: true },
]

/* It swings from the ceiling. */
const motion: IconMotion = {
  cord: swing(9, "8px 1.25px"),
  shade: swing(9, "8px 1.25px"),
  bulb: swing(9, "8px 1.25px"),
  rays: pop(1.2, "8px 10.5px", { delay: 60 }),
}

function CeilingLampIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CeilingLampIcon }
