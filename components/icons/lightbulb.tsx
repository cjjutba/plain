import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bulb", as: "body", d: "M9.09 1.82c-2.99-.53-5.15 .98-5.63 3.73c-.27 1.54 .22 2.72 .97 3.8c.4 .57 .61 1.05 .66 1.61l4.63 .82c.24-.51 .6-.89 1.17-1.29c1.08-.76 1.94-1.7 2.21-3.24c.48-2.75-1.03-4.91-4.02-5.44Z" },
  { part: "glint", as: "line", d: "M6.09 5.87c.29-1.09 .98-1.62 2.08-1.62", cut: true, stone: true },
  { part: "cap", as: "line", d: "M5.53 13.54c.91 .46 1.88 .63 2.9 .51" },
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
