import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bulb", as: "body", d: "M8 1.6c-3.1 0-5 1.9-5 4.75 0 1.6.7 2.7 1.65 3.65.5.5.8.95.95 1.5h4.8c.15-.55.45-1 .95-1.5.95-.95 1.65-2.05 1.65-3.65 0-2.85-1.9-4.75-5-4.75Z" },
  { part: "glint", as: "line", d: "M5.7 6.2c.1-1.15.7-1.8 1.8-2", cut: true, stone: true },
  { part: "cap", as: "line", d: "M6.5 14c1 .3 2 .3 3 0" },
]

/* It flickers twice and swells as it comes on. */
const motion: IconMotion = {
  bulb: beat("8px 11px"),
  glint: beat("8px 11px", { delay: 50 }),
  cap: settle(0.3),
}

function LightbulbIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LightbulbIcon }
