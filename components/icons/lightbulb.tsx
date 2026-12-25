import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bulb", as: "body", d: "M8 1.5C11 1.5 13 3.5 13 6.3C13 7.9 12.3 9.1 11.35 10C10.75 10.55 10.4 11.05 10.3 11.75C10.27 11.92 10.15 12 10 12L8 12L6 12C5.85 12 5.73 11.92 5.7 11.75C5.6 11.05 5.25 10.55 4.65 10C3.7 9.1 3 7.9 3 6.3C3 3.5 5 1.5 8 1.5Z" },
  { part: "glint", as: "line", d: "M5.5 6.25C5.6 5 6.4 4.1 7.6 4", cut: true },
  { part: "cap", as: "line", d: "M6.5 14.5h3", low: true, stone: true },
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
